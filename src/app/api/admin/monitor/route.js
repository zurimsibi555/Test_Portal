import { NextResponse } from 'next/server';
import { getStore, saveStore } from '@/lib/store';
import {
  listActiveLiveFeeds,
  requestSessionTermination,
  upsertRtcOffer,
  addRtcAdminCandidate,
  closeRtcViewer,
} from '@/lib/liveMonitor';
import { saveAndPersistSubmissionPdf } from '@/lib/pdfReport';
import { savePersistedSubmission } from '@/lib/submissionStore';
import { gradeAttemptedAnswers } from '@/lib/gradeSubmission';
import { verifyAdmin } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  try {
    if (!verifyAdmin(req)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const listeningSessionId = searchParams.get('listeningSessionId') || null;
    const afterAudioSeq = Number(searchParams.get('afterAudioSeq') || 0);
    const viewerId = searchParams.get('viewerId') || null;
    const frameSeqsRaw = searchParams.get('frameSeqs') || '';
    const knownFrameSeqs = {};
    if (frameSeqsRaw) {
      for (const pair of frameSeqsRaw.split(',')) {
        const [sid, seq] = pair.split(':');
        if (sid && seq) knownFrameSeqs[sid] = Number(seq) || 0;
      }
    }

    const feeds = listActiveLiveFeeds(45000, {
      listeningSessionId,
      afterAudioSeq,
      knownFrameSeqs,
      viewerId,
    });
    return NextResponse.json(
      {
        success: true,
        feeds,
        serverTime: new Date().toISOString(),
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    if (!verifyAdmin(req)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { action, sessionId, reason, viewerId, offerId, offer, candidate } = await req.json();

    if (action === 'rtc_close') {
      closeRtcViewer(viewerId, sessionId || null);
      return NextResponse.json({ success: true });
    }

    if (!sessionId) {
      return NextResponse.json({ success: false, message: 'sessionId is required' }, { status: 400 });
    }

    if (action === 'rtc_offer') {
      const ok = upsertRtcOffer(sessionId, viewerId, offerId, offer);
      return NextResponse.json({ success: ok });
    }

    if (action === 'rtc_ice') {
      const ok = addRtcAdminCandidate(sessionId, viewerId, offerId, candidate);
      return NextResponse.json({ success: ok });
    }

    if (action === 'terminate') {
      const terminationReason =
        reason || 'Terminated remotely by Administrator during live camera/mic monitoring';
      requestSessionTermination(sessionId, terminationReason);

      const store = getStore();
      const session = store.sessions[sessionId];
      if (session && !session.isSubmitted) {
        session.violated = true;
        session.violationReason = terminationReason;
        session.isSubmitted = true;

        const test = store.tests.find((t) => t.id === session.testId);
        const graded = await gradeAttemptedAnswers(store, session);

        const sub = {
          id: `sub_${Date.now()}`,
          sessionId,
          testId: session.testId,
          testTitle: test?.title || session.testId,
          studentName: session.studentName,
          rollNo: session.rollNo,
          violated: true,
          violationReason: terminationReason,
          webcamWarnings: session.webcamWarnings || 0,
          submittedAt: new Date().toISOString(),
          mcqScore: graded.mcqScore,
          mcqMaxScore: graded.mcqMaxScore,
          codeScore: graded.codeScore,
          codeMaxScore: graded.codeMaxScore,
          totalScore: graded.totalScore,
          totalMaxScore: graded.totalMaxScore,
          score: graded.totalScore,
          mcqAttemptedCount: graded.mcqAttemptedCount,
          totalMcqs: graded.totalMcqs,
          codingAttemptedCount: graded.codingAttemptedCount,
          totalCodings: graded.totalCodings,
          status: 'TERMINATED BY ADMIN',
          mcqDetails: graded.mcqDetails,
          codingDetails: graded.codingDetails,
          sentToStudent: false,
        };

        try {
          const { fileName, storagePath } = await saveAndPersistSubmissionPdf(sub);
          sub.pdfFileName = fileName;
          sub.pdfStoragePath = storagePath;
          sub.pdfGeneratedAt = new Date().toISOString();
        } catch (err) {
          console.error('PDF generation failed on admin termination:', err);
        }

        await savePersistedSubmission(sub);
        saveStore(store);
      }

      return NextResponse.json({ success: true, message: 'Session termination requested.' });
    }

    return NextResponse.json({ success: false, message: 'Invalid action' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
