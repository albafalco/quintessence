export function SzolapMagyarazat() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-heading font-bold text-white">📖 Szólap Magyarázat</h2>

      <div className="bg-[#1e1e2e] rounded-xl p-6 border border-[#2d2d3f] space-y-4">
        <section>
          <h3 className="font-semibold text-amber-400 mb-2">his / her / its — az ő (birtok)</h3>
          <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
            <li><strong>his</strong> — hímnemű birtok: <em>his car</em> (az ő autója — hímnem)</li>
            <li><strong>her</strong> — nőnemű birtok: <em>her car</em> (az ő autója — nőnem)</li>
            <li><strong>its</strong> — semleges nemű (tárgy, állat): <em>its name</em> (a neve)</li>
          </ul>
        </section>

        <section>
          <h3 className="font-semibold text-amber-400 mb-2">your — az Ön / a te / a ti / az Önök</h3>
          <p className="text-sm text-slate-300">
            Az angol <strong>your</strong> szó egyszerre jelenti a te, a ti, az Ön és az Önök szavakat.
            A kontextusból derül ki, melyik értelmű.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-amber-400 mb-2">he / she — ő (személyre)</h3>
          <p className="text-sm text-slate-300">
            Személyekre: <strong>he</strong> (hímnem), <strong>she</strong> (nőnem).
            Tárgyakra és állatokra: <strong>it</strong>.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-amber-400 mb-2">it / this / that — ez, az (semleges)</h3>
          <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
            <li><strong>it</strong> — semleges „ez/az" (visszautalás)</li>
            <li><strong>this</strong> — közeli dolog: <em>ez</em></li>
            <li><strong>that</strong> — távolabbi dolog: <em>az</em></li>
          </ul>
        </section>

        <section>
          <h3 className="font-semibold text-amber-400 mb-2">still / already — még / már</h3>
          <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
            <li><strong>still</strong> — valami folyamatosan fennáll: <em>She is still here.</em> (Még mindig itt van.)</li>
            <li><strong>already</strong> — valami megtörtént: <em>It is already done.</em> (Már kész van.)</li>
          </ul>
        </section>

        <section>
          <h3 className="font-semibold text-amber-400 mb-2">enough — eléggé (pozíciója)</h3>
          <p className="text-sm text-slate-300">
            Az <strong>enough</strong> melléknév <em>után</em> áll: <em>good enough</em> (elég jó).
            Főnév <em>előtt</em> áll: <em>enough time</em> (elég idő).
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-amber-400 mb-2">Elöljárók és határozók</h3>
          <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
            <li><strong>at home</strong> — otthon (nem „in home")</li>
            <li><strong>near / far</strong> — közel / távol</li>
            <li><strong>here / there</strong> — itt / ott</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
