import { supabaseAdmin } from '@/lib/supabase';
import { getStore, saveStore } from '@/lib/store';
import {
  deleteSubmissionPdf,
  clearAllSubmissionPdfs,
  deletePdfFromSupabase,
  clearAllPdfsFromSupabase,
} from '@/lib/pdfReport';

function toDbRow(sub) {
  return {
    id: sub.id,
    session_id: sub.sessionId || null,
    test_id: sub.testId,
    test_title: sub.testTitle || null,
    student_name: sub.studentName,
    roll_no: sub.rollNo,
    mcq_score: Number(sub.mcqScore ?? 0),
    mcq_max_score: Number(sub.mcqMaxScore ?? 0),
    code_score: Number(sub.codeScore ?? 0),
    code_max_score: Number(sub.codeMaxScore ?? 0),
    total_score: Number(sub.totalScore ?? 0),
    total_max_score: Number(sub.totalMaxScore ?? 0),
    mcq_attempted_count: Number(sub.mcqAttemptedCount ?? 0),
    total_mcqs: Number(sub.totalMcqs ?? 0),
    coding_attempted_count: Number(sub.codingAttemptedCount ?? 0),
    total_codings: Number(sub.totalCodings ?? 0),
    webcam_warnings: Number(sub.webcamWarnings ?? 0),
    violated: Boolean(sub.violated),
    violation_reason: sub.violationReason || null,
    status: sub.status || 'COMPLETED',
    mcq_details: sub.mcqDetails || [],
    coding_details: sub.codingDetails || [],
    sent_to_student: Boolean(sub.sentToStudent),
    sent_at: sub.sentAt || null,
    pdf_file_name: sub.pdfFileName || null,
    pdf_storage_path: sub.pdfStoragePath || null,
    pdf_generated_at: sub.pdfGeneratedAt || null,
    submitted_at: sub.submittedAt || new Date().toISOString(),
  };
}

function fromDbRow(row) {
  return {
    id: row.id,
    sessionId: row.session_id,
    testId: row.test_id,
    testTitle: row.test_title || row.test_id,
    studentName: row.student_name,
    rollNo: row.roll_no,
    mcqScore: Number(row.mcq_score ?? 0),
    mcqMaxScore: Number(row.mcq_max_score ?? 0),
    codeScore: Number(row.code_score ?? 0),
    codeMaxScore: Number(row.code_max_score ?? 0),
    totalScore: Number(row.total_score ?? 0),
    totalMaxScore: Number(row.total_max_score ?? 0),
    score: Number(row.total_score ?? 0),
    mcqAttemptedCount: Number(row.mcq_attempted_count ?? 0),
    totalMcqs: Number(row.total_mcqs ?? 0),
    codingAttemptedCount: Number(row.coding_attempted_count ?? 0),
    totalCodings: Number(row.total_codings ?? 0),
    webcamWarnings: Number(row.webcam_warnings ?? 0),
    violated: Boolean(row.violated),
    violationReason: row.violation_reason,
    status: row.status || (row.violated ? 'DISQUALIFIED / AUTO_SUBMITTED' : 'COMPLETED'),
    mcqDetails: Array.isArray(row.mcq_details) ? row.mcq_details : [],
    codingDetails: Array.isArray(row.coding_details) ? row.coding_details : [],
    sentToStudent: Boolean(row.sent_to_student),
    sentAt: row.sent_at || null,
    pdfFileName: row.pdf_file_name || null,
    pdfStoragePath: row.pdf_storage_path || null,
    pdfGeneratedAt: row.pdf_generated_at || null,
    submittedAt: row.submitted_at,
  };
}

/**
 * Persists a submission to local store and Supabase `submissions` table.
 */
export async function savePersistedSubmission(submission) {
  const store = getStore();
  if (!Array.isArray(store.submissions)) {
    store.submissions = [];
  }
  const existingIdx = store.submissions.findIndex((s) => s.id === submission.id);
  if (existingIdx >= 0) {
    store.submissions[existingIdx] = submission;
  } else {
    store.submissions.push(submission);
  }
  saveStore(store);

  if (supabaseAdmin) {
    const row = toDbRow(submission);
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const { error } = await supabaseAdmin
          .from('submissions')
          .upsert(row, { onConflict: 'id' });
        if (!error) {
          break;
        }
        console.error(`Supabase submission upsert failed (attempt ${attempt}/2):`, error.message);
      } catch (err) {
        console.error(`Supabase submission upsert error (attempt ${attempt}/2):`, err.message);
      }
    }
  }
  return submission;
}

/**
 * Lists all submissions from Supabase (ordered oldest->newest so UI reverse() shows newest first),
 * falling back to local store.json if Supabase is unavailable.
 */
export async function listPersistedSubmissions() {
  const store = getStore();
  const localSubs = Array.isArray(store.submissions) ? store.submissions : [];

  if (!supabaseAdmin) {
    return localSubs;
  }

  try {
    const { data, error } = await supabaseAdmin
      .from('submissions')
      .select('*')
      .order('submitted_at', { ascending: true });

    if (error || !Array.isArray(data)) {
      if (error) console.error('Supabase list submissions failed:', error.message);
      return localSubs;
    }

    const dbSubs = data.map(fromDbRow);
    const dbIds = new Set(dbSubs.map((s) => s.id));
    // Include any unsynced local submissions that are not yet in DB
    const unsyncedLocal = localSubs.filter((s) => !dbIds.has(s.id));
    return [...dbSubs, ...unsyncedLocal];
  } catch (err) {
    console.error('Supabase list submissions error:', err.message);
    return localSubs;
  }
}

export async function getPersistedSubmissionCount() {
  if (supabaseAdmin) {
    try {
      const { count, error } = await supabaseAdmin
        .from('submissions')
        .select('id', { count: 'exact', head: true });
      if (!error && typeof count === 'number') {
        return count;
      }
    } catch (err) {
      console.error('Supabase submission count error:', err.message);
    }
  }
  const store = getStore();
  return Array.isArray(store.submissions) ? store.submissions.length : 0;
}

export async function getPersistedSubmissionById(submissionId) {
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('submissions')
        .select('*')
        .eq('id', submissionId)
        .maybeSingle();
      if (!error && data) {
        return fromDbRow(data);
      }
    } catch (err) {
      console.error('Supabase get submission error:', err.message);
    }
  }
  const store = getStore();
  return (store.submissions || []).find((s) => s.id === submissionId) || null;
}

export async function hasStudentSubmitted(testId, rollNo) {
  const normalizedRoll = String(rollNo || '').trim().toLowerCase();
  const store = getStore();
  const inLocal = (store.submissions || []).some(
    (s) => s.testId === testId && String(s.rollNo || '').trim().toLowerCase() === normalizedRoll
  );
  if (inLocal) return true;

  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('submissions')
        .select('id, roll_no')
        .eq('test_id', testId);
      if (!error && Array.isArray(data)) {
        return data.some(
          (row) => String(row.roll_no || '').trim().toLowerCase() === normalizedRoll
        );
      }
    } catch (err) {
      console.error('Supabase duplicate check error:', err.message);
    }
  }
  return false;
}

export async function updatePersistedSubmissionSentStatus(submissionId, sentToStudent) {
  const sentBool = Boolean(sentToStudent);
  const sentAt = sentBool ? new Date().toISOString() : null;

  const store = getStore();
  const localSub = (store.submissions || []).find((s) => s.id === submissionId);
  if (localSub) {
    localSub.sentToStudent = sentBool;
    localSub.sentAt = sentAt;
    saveStore(store);
  }

  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('submissions')
        .update({ sent_to_student: sentBool, sent_at: sentAt })
        .eq('id', submissionId)
        .select('*')
        .maybeSingle();
      if (!error && data) {
        return fromDbRow(data);
      }
    } catch (err) {
      console.error('Supabase update sent status error:', err.message);
    }
  }

  return localSub || null;
}

export async function deletePersistedSubmission(submissionId) {
  const store = getStore();
  const existedLocally = (store.submissions || []).some((s) => s.id === submissionId);
  let existedInDb = false;

  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('submissions')
        .delete()
        .eq('id', submissionId)
        .select('id');
      if (!error && Array.isArray(data) && data.length > 0) {
        existedInDb = true;
      }
    } catch (err) {
      console.error('Supabase delete submission error:', err.message);
    }
    await deletePdfFromSupabase(submissionId);
  }

  if (existedLocally) {
    store.submissions = store.submissions.filter((s) => s.id !== submissionId);
    saveStore(store);
  }
  deleteSubmissionPdf(submissionId);

  return existedLocally || existedInDb;
}

export async function clearAllPersistedSubmissions() {
  const store = getStore();
  store.submissions = [];
  store.sessions = {};
  saveStore(store);
  clearAllSubmissionPdfs();

  if (supabaseAdmin) {
    try {
      await supabaseAdmin.from('submissions').delete().neq('id', '');
    } catch (err) {
      console.error('Supabase clear all submissions error:', err.message);
    }
    await clearAllPdfsFromSupabase();
  }
}
