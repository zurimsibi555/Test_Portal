'use client';

/**
 * Crisp, theme-aware SVG technical & flowchart diagrams for every Java topic.
 * Automatically adapts to Light (Milky White + Red) and Dark (Black + Yellow).
 */
export default function TopicDiagram({ topicId }) {
  return (
    <div className="bg-white dark:bg-[#121215] border border-[#CFC7BA] dark:border-zinc-800 rounded-2xl overflow-hidden shadow-[0_6px_22px_-6px_rgba(20,18,16,0.1)] dark:shadow-none">
      <div className="px-5 py-3 border-b border-[#D4CEC3] dark:border-zinc-800 bg-[#F5F1EA] dark:bg-zinc-900/70 flex items-center justify-between">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-600 dark:text-yellow-400">
          Visual Architecture Diagram
        </span>
        <span className="text-[10px] font-mono text-stone-500 dark:text-zinc-400">
          Interactive Vector Flow
        </span>
      </div>

      <div className="p-5 sm:p-6 bg-[#FAF8F5] dark:bg-[#0D0D10] overflow-x-auto">
        {topicId === 'java-basics-io' && <JvmDiagram />}
        {topicId === 'conditionals-switch' && <ConditionalsDiagram />}
        {topicId === 'loops-jumps' && <LoopsDiagram />}
        {topicId === 'methods-overloading' && <MethodsDiagram />}
        {topicId === 'classes-objects-constructors' && <StackHeapDiagram />}
        {topicId === 'inheritance-polymorphism' && <InheritanceDiagram />}
        {topicId === 'encapsulation-abstraction' && <EncapsulationDiagram />}
      </div>
    </div>
  );
}

function JvmDiagram() {
  return (
    <div className="space-y-4">
      <svg viewBox="0 0 760 190" className="w-full min-w-[560px] h-auto">
        <defs>
          <marker id="arrow-jvm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-red-600 dark:fill-yellow-400" />
          </marker>
        </defs>

        {/* Box 1: Source */}
        <rect x="12" y="45" width="150" height="86" rx="10" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
        <text x="87" y="74" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">STEP 1 • SOURCE</text>
        <text x="87" y="96" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[14px] font-bold">Main.java</text>
        <text x="87" y="114" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[10px]">Human-readable code</text>

        {/* Arrow 1 */}
        <line x1="164" y1="88" x2="218" y2="88" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2.2" markerEnd="url(#arrow-jvm)" />
        <text x="191" y="76" textAnchor="middle" className="fill-[#141210] dark:fill-zinc-200 text-[10px] font-mono font-bold">javac</text>

        {/* Box 2: Bytecode */}
        <rect x="224" y="45" width="150" height="86" rx="10" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
        <text x="299" y="74" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">STEP 2 • BYTECODE</text>
        <text x="299" y="96" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[14px] font-bold">Main.class</text>
        <text x="299" y="114" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[10px]">Platform independent</text>

        {/* Arrow 2 */}
        <line x1="376" y1="88" x2="430" y2="88" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2.2" markerEnd="url(#arrow-jvm)" />
        <text x="403" y="76" textAnchor="middle" className="fill-[#141210] dark:fill-zinc-200 text-[10px] font-mono font-bold">java</text>

        {/* Box 3: JVM */}
        <rect x="436" y="30" width="165" height="116" rx="10" className="fill-red-50/80 dark:fill-yellow-400/10 stroke-red-500 dark:stroke-yellow-400" strokeWidth="1.8" />
        <text x="518" y="55" textAnchor="middle" className="fill-red-700 dark:fill-yellow-400 text-[10px] font-mono font-bold">STEP 3 • JVM ENGINE</text>
        <rect x="452" y="66" width="133" height="22" rx="5" className="fill-white dark:fill-zinc-900 stroke-red-200 dark:stroke-yellow-400/30" />
        <text x="518" y="81" textAnchor="middle" className="fill-[#141210] dark:fill-zinc-200 text-[10px] font-semibold">Class Loader + Verifier</text>
        <rect x="452" y="96" width="133" height="22" rx="5" className="fill-white dark:fill-zinc-900 stroke-red-200 dark:stroke-yellow-400/30" />
        <text x="518" y="111" textAnchor="middle" className="fill-[#141210] dark:fill-zinc-200 text-[10px] font-semibold">Interpreter + JIT Compiler</text>
        <text x="518" y="136" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[9px]">Converts to 0s &amp; 1s</text>

        {/* Arrow 3 */}
        <line x1="603" y1="88" x2="638" y2="88" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2.2" markerEnd="url(#arrow-jvm)" />

        {/* Box 4: Output */}
        <rect x="644" y="45" width="106" height="86" rx="10" className="fill-[#141210] dark:fill-yellow-400" />
        <text x="697" y="78" textAnchor="middle" className="fill-red-400 dark:fill-black/70 text-[10px] font-mono font-bold">CONSOLE</text>
        <text x="697" y="99" textAnchor="middle" className="fill-white dark:fill-black text-[13px] font-bold">Output</text>
        <text x="697" y="116" textAnchor="middle" className="fill-stone-400 dark:fill-black/70 text-[9.5px] font-mono">Welcome!</text>

        {/* Bottom Layer Legend */}
        <rect x="12" y="158" width="738" height="24" rx="6" className="fill-white dark:fill-zinc-900 stroke-[#D4CEC3] dark:stroke-zinc-800" />
        <text x="381" y="174" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[10.5px] font-mono">
          JDK = JRE + javac Compiler   |   JRE = JVM + Standard Libraries   |   JVM = Bytecode Execution Engine
        </text>
      </svg>

      {/* Optional Reference Illustration */}
      <details className="group border border-[#D4CEC3] dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/60 p-3">
        <summary className="cursor-pointer text-xs font-semibold text-[#141210] dark:text-zinc-200 flex items-center justify-between">
          <span>View Illustrated Concept Poster (JVM Pipeline)</span>
          <span className="text-[11px] font-mono text-red-600 dark:text-yellow-400 group-open:hidden">Expand</span>
          <span className="text-[11px] font-mono text-red-600 dark:text-yellow-400 hidden group-open:inline">Hide</span>
        </summary>
        <div className="mt-3 rounded-lg overflow-hidden border border-[#D4CEC3] dark:border-zinc-800">
          <img
            src="/images/prepare/jvm-architecture.jpg"
            alt="Java JDK JRE JVM Architecture Diagram"
            className="w-full max-h-80 object-contain bg-[#FAF8F5]"
          />
        </div>
      </details>
    </div>
  );
}

function ConditionalsDiagram() {
  return (
    <svg viewBox="0 0 740 210" className="w-full min-w-[540px] h-auto">
      <defs>
        <marker id="arrow-cond" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-red-600 dark:fill-yellow-400" />
        </marker>
      </defs>

      {/* Input */}
      <rect x="16" y="72" width="115" height="60" rx="10" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
      <text x="73" y="96" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">INPUT</text>
      <text x="73" y="116" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[13px] font-bold">marks = 82</text>

      <line x1="131" y1="102" x2="178" y2="102" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2" markerEnd="url(#arrow-cond)" />

      {/* Decision 1 */}
      <rect x="184" y="68" width="142" height="68" rx="10" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
      <text x="255" y="93" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[10px] font-mono">if (marks &gt;= 90)</text>
      <text x="255" y="114" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[12px] font-bold">FALSE (82 &lt; 90)</text>

      {/* Arrow to Decision 2 */}
      <line x1="326" y1="102" x2="378" y2="102" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2" markerEnd="url(#arrow-cond)" />
      <text x="352" y="92" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[9.5px] font-mono">else if</text>

      {/* Decision 2 */}
      <rect x="384" y="68" width="148" height="68" rx="10" className="fill-red-50 dark:fill-yellow-400/15 stroke-red-600 dark:stroke-yellow-400" strokeWidth="1.8" />
      <text x="458" y="93" textAnchor="middle" className="fill-red-700 dark:fill-yellow-300 text-[10px] font-mono">else if (marks &gt;= 75)</text>
      <text x="458" y="114" textAnchor="middle" className="fill-red-700 dark:fill-yellow-400 text-[12px] font-bold">TRUE! Match Found</text>

      {/* Arrow to Output */}
      <line x1="532" y1="102" x2="580" y2="102" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2" markerEnd="url(#arrow-cond)" />

      {/* Output */}
      <rect x="586" y="72" width="138" height="60" rx="10" className="fill-[#141210] dark:fill-yellow-400" />
      <text x="655" y="96" textAnchor="middle" className="fill-red-400 dark:fill-black/70 text-[10px] font-mono font-bold">EXECUTE &amp; EXIT</text>
      <text x="655" y="116" textAnchor="middle" className="fill-white dark:fill-black text-[13px] font-bold">Print &quot;Grade A&quot;</text>

      {/* Skipped else note */}
      <rect x="184" y="160" width="540" height="32" rx="8" className="fill-white dark:fill-zinc-900 stroke-[#D4CEC3] dark:stroke-zinc-800" />
      <text x="454" y="180" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[11px] font-mono">
        Remaining else-if / else blocks are SKIPPED automatically once a TRUE branch executes!
      </text>
    </svg>
  );
}

function LoopsDiagram() {
  return (
    <svg viewBox="0 0 740 220" className="w-full min-w-[540px] h-auto">
      <defs>
        <marker id="arrow-loop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-red-600 dark:fill-yellow-400" />
        </marker>
      </defs>

      {/* 1. Init */}
      <rect x="14" y="55" width="135" height="66" rx="10" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
      <text x="81" y="79" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">1. INIT (ONCE)</text>
      <text x="81" y="101" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[13px] font-bold font-mono">int i = 1;</text>

      <line x1="149" y1="88" x2="195" y2="88" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2" markerEnd="url(#arrow-loop)" />

      {/* 2. Condition */}
      <rect x="201" y="50" width="150" height="76" rx="10" className="fill-red-50 dark:fill-yellow-400/15 stroke-red-600 dark:stroke-yellow-400" strokeWidth="1.8" />
      <text x="276" y="75" textAnchor="middle" className="fill-red-700 dark:fill-yellow-400 text-[10px] font-mono font-bold">2. CONDITION</text>
      <text x="276" y="96" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[14px] font-bold font-mono">i &lt;= N ?</text>
      <text x="276" y="114" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[9.5px]">Checked every round</text>

      {/* TRUE -> Body */}
      <line x1="351" y1="88" x2="404" y2="88" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2" markerEnd="url(#arrow-loop)" />
      <text x="377" y="78" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">TRUE</text>

      {/* 3. Body */}
      <rect x="410" y="55" width="140" height="66" rx="10" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
      <text x="480" y="79" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">3. LOOP BODY</text>
      <text x="480" y="101" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[12.5px] font-bold">Run Statements</text>

      {/* Body -> Update */}
      <line x1="550" y1="88" x2="594" y2="88" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2" markerEnd="url(#arrow-loop)" />

      {/* 4. Update */}
      <rect x="600" y="55" width="126" height="66" rx="10" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
      <text x="663" y="79" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">4. UPDATE</text>
      <text x="663" y="101" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[13px] font-bold font-mono">i++</text>

      {/* Loop-back arc from Update to Condition */}
      <path d="M 663 55 L 663 22 L 276 22 L 276 44" fill="none" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2" markerEnd="url(#arrow-loop)" />
      <text x="470" y="16" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-300 text-[10px] font-mono font-bold">Repeat until condition is FALSE</text>

      {/* FALSE -> Exit */}
      <line x1="276" y1="126" x2="276" y2="162" className="stroke-stone-500 dark:stroke-zinc-400" strokeWidth="2" markerEnd="url(#arrow-loop)" />
      <text x="298" y="148" className="fill-stone-500 dark:fill-zinc-400 text-[10px] font-mono font-bold">FALSE</text>
      <rect x="206" y="168" width="140" height="38" rx="8" className="fill-[#141210] dark:fill-yellow-400" />
      <text x="276" y="191" textAnchor="middle" className="fill-white dark:fill-black text-[12px] font-bold">Exit Loop</text>

      {/* Jump badges */}
      <rect x="410" y="166" width="316" height="40" rx="8" className="fill-white dark:fill-zinc-900 stroke-[#D4CEC3] dark:stroke-zinc-800" />
      <text x="568" y="183" textAnchor="middle" className="fill-[#141210] dark:fill-zinc-200 text-[10.5px] font-mono font-bold">
        continue = skip current round &amp; jump to i++
      </text>
      <text x="568" y="199" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10.5px] font-mono font-bold">
        break = stop loop immediately &amp; Exit
      </text>
    </svg>
  );
}

function MethodsDiagram() {
  return (
    <svg viewBox="0 0 740 180" className="w-full min-w-[540px] h-auto">
      <defs>
        <marker id="arrow-meth" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-red-600 dark:fill-yellow-400" />
        </marker>
      </defs>

      {/* Caller */}
      <rect x="20" y="34" width="210" height="110" rx="12" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
      <text x="125" y="60" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">CALLER: main()</text>
      <text x="125" y="88" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[13px] font-bold font-mono">int ans = add(4, 6);</text>
      <text x="125" y="114" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[10.5px]">Pauses &amp; waits for return</text>

      {/* Call Arrow */}
      <path d="M 232 68 L 354 68" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2.2" markerEnd="url(#arrow-meth)" />
      <text x="293" y="57" textAnchor="middle" className="fill-[#141210] dark:fill-zinc-200 text-[10px] font-mono font-bold">Arguments: (4, 6)</text>

      {/* Return Arrow */}
      <path d="M 358 116 L 236 116" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2.2" strokeDasharray="5,4" markerEnd="url(#arrow-meth)" />
      <text x="297" y="135" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">return 10;</text>

      {/* Callee */}
      <rect x="362" y="34" width="356" height="110" rx="12" className="fill-red-50/70 dark:fill-yellow-400/10 stroke-red-600 dark:stroke-yellow-400" strokeWidth="1.8" />
      <text x="540" y="60" textAnchor="middle" className="fill-red-700 dark:fill-yellow-400 text-[10px] font-mono font-bold">METHOD: static int add(int a, int b)</text>
      <text x="540" y="88" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[13px] font-bold font-mono">a = 4, b = 6  --&gt;  return a + b;</text>
      <text x="540" y="114" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-300 text-[10.5px]">Overloading = same name, different parameter list</text>
    </svg>
  );
}

function StackHeapDiagram() {
  return (
    <svg viewBox="0 0 740 215" className="w-full min-w-[540px] h-auto">
      <defs>
        <marker id="arrow-mem" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-red-600 dark:fill-yellow-400" />
        </marker>
      </defs>

      {/* Blueprint */}
      <rect x="20" y="12" width="700" height="38" rx="8" className="fill-[#141210] dark:fill-yellow-400" />
      <text x="370" y="36" textAnchor="middle" className="fill-white dark:fill-black text-[12px] font-mono font-bold">
        CLASS BLUEPRINT: class Student &#123; String name; int rollNo; &#125; (No Object Memory Yet)
      </text>

      {/* Stack Box */}
      <rect x="20" y="66" width="240" height="136" rx="12" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
      <text x="140" y="88" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[11px] font-mono font-bold">STACK MEMORY (References)</text>
      <rect x="40" y="102" width="200" height="36" rx="7" className="fill-[#FAF8F5] dark:fill-zinc-800 stroke-[#D4CEC3] dark:stroke-zinc-700" />
      <text x="140" y="124" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[12px] font-mono font-bold">s1  --&gt; @101A</text>
      <rect x="40" y="150" width="200" height="36" rx="7" className="fill-[#FAF8F5] dark:fill-zinc-800 stroke-[#D4CEC3] dark:stroke-zinc-700" />
      <text x="140" y="172" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[12px] font-mono font-bold">s2  --&gt; @204B</text>

      {/* Pointers */}
      <line x1="242" y1="120" x2="368" y2="120" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2.2" markerEnd="url(#arrow-mem)" />
      <line x1="242" y1="168" x2="368" y2="168" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2.2" markerEnd="url(#arrow-mem)" />

      {/* Heap Box */}
      <rect x="374" y="66" width="346" height="136" rx="12" className="fill-red-50/60 dark:fill-yellow-400/10 stroke-red-500 dark:stroke-yellow-400" strokeWidth="1.8" />
      <text x="547" y="88" textAnchor="middle" className="fill-red-700 dark:fill-yellow-400 text-[11px] font-mono font-bold">HEAP MEMORY (new Student() Objects)</text>
      <rect x="394" y="102" width="306" height="36" rx="7" className="fill-white dark:fill-zinc-900 stroke-red-200 dark:stroke-yellow-400/30" />
      <text x="547" y="124" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[12px] font-mono font-bold">@101A: name=&quot;Aryan&quot;, rollNo=101</text>
      <rect x="394" y="150" width="306" height="36" rx="7" className="fill-white dark:fill-zinc-900 stroke-red-200 dark:stroke-yellow-400/30" />
      <text x="547" y="172" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[12px] font-mono font-bold">@204B: name=&quot;Riya&quot;, rollNo=102</text>
    </svg>
  );
}

function InheritanceDiagram() {
  return (
    <svg viewBox="0 0 740 190" className="w-full min-w-[540px] h-auto">
      <defs>
        <marker id="arrow-inh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-red-600 dark:fill-yellow-400" />
        </marker>
      </defs>

      {/* Parent */}
      <rect x="245" y="14" width="250" height="58" rx="10" className="fill-[#141210] dark:fill-yellow-400" />
      <text x="370" y="37" textAnchor="middle" className="fill-red-400 dark:fill-black/70 text-[10px] font-mono font-bold">PARENT / SUPERCLASS</text>
      <text x="370" y="57" textAnchor="middle" className="fill-white dark:fill-black text-[14px] font-bold">Animal &#123; sound() &#125;</text>

      {/* Arrows up */}
      <line x1="185" y1="124" x2="310" y2="75" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2.2" markerEnd="url(#arrow-inh)" />
      <line x1="555" y1="124" x2="430" y2="75" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2.2" markerEnd="url(#arrow-inh)" />
      <text x="225" y="96" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-300 text-[10px] font-mono font-bold">extends</text>
      <text x="515" y="96" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-300 text-[10px] font-mono font-bold">extends</text>

      {/* Child 1 */}
      <rect x="55" y="126" width="260" height="54" rx="10" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
      <text x="185" y="149" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">SUBCLASS 1</text>
      <text x="185" y="167" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[12.5px] font-bold">Dog -&gt; sound(): &quot;Bark&quot;</text>

      {/* Child 2 */}
      <rect x="425" y="126" width="260" height="54" rx="10" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
      <text x="555" y="149" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">SUBCLASS 2</text>
      <text x="555" y="167" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[12.5px] font-bold">Cat -&gt; sound(): &quot;Meow&quot;</text>
    </svg>
  );
}

function EncapsulationDiagram() {
  return (
    <svg viewBox="0 0 740 185" className="w-full min-w-[540px] h-auto">
      <defs>
        <marker id="arrow-enc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-red-600 dark:fill-yellow-400" />
        </marker>
      </defs>

      {/* Outside World */}
      <rect x="18" y="48" width="160" height="86" rx="10" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" strokeWidth="1.5" />
      <text x="98" y="78" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[10px] font-mono font-bold">OUTSIDE CODE</text>
      <text x="98" y="102" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[12.5px] font-bold">main() / Caller</text>

      {/* Arrow */}
      <line x1="180" y1="91" x2="264" y2="91" className="stroke-red-600 dark:stroke-yellow-400" strokeWidth="2.2" markerEnd="url(#arrow-enc)" />
      <text x="222" y="80" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">Public API</text>

      {/* Capsule */}
      <rect x="270" y="20" width="450" height="145" rx="16" className="fill-red-50/60 dark:fill-yellow-400/10 stroke-red-600 dark:stroke-yellow-400" strokeWidth="2" />
      <text x="495" y="44" textAnchor="middle" className="fill-red-700 dark:fill-yellow-400 text-[11px] font-mono font-bold">ENCAPSULATED CLASS: BankAccount</text>

      {/* Public Methods */}
      <rect x="292" y="58" width="185" height="86" rx="10" className="fill-white dark:fill-zinc-900 stroke-[#CFC7BA] dark:stroke-zinc-700" />
      <text x="384" y="82" textAnchor="middle" className="fill-red-600 dark:fill-yellow-400 text-[10px] font-mono font-bold">PUBLIC GET/SET</text>
      <text x="384" y="103" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[11.5px] font-mono font-bold">deposit(amt)</text>
      <text x="384" y="122" textAnchor="middle" className="fill-[#141210] dark:fill-white text-[11.5px] font-mono font-bold">getBalance()</text>

      {/* Private Data */}
      <rect x="502" y="58" width="196" height="86" rx="10" className="fill-[#141210] dark:fill-yellow-400" />
      <text x="600" y="82" textAnchor="middle" className="fill-red-400 dark:fill-black/70 text-[10px] font-mono font-bold">PRIVATE DATA (LOCKED)</text>
      <text x="600" y="106" textAnchor="middle" className="fill-white dark:fill-black text-[13px] font-mono font-bold">private double balance</text>
      <text x="600" y="126" textAnchor="middle" className="fill-stone-400 dark:fill-black/70 text-[10px]">Direct access blocked</text>
    </svg>
  );
}
