export function NyelvtanI() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-heading font-bold text-white">📐 Nyelvtan I.</h2>

      <div className="bg-[#1e1e2e] rounded-xl p-6 border border-[#2d2d3f] space-y-6">
        <section>
          <h3 className="font-semibold text-amber-400 mb-3">ABC szerkezetek</h3>
          <div className="text-sm text-slate-300 space-y-2">
            <p><strong className="text-white">a.</strong> Főnév + is + melléknév: <em>The car is good.</em></p>
            <p><strong className="text-white">b.</strong> Főnév + is + főnév: <em>He is a teacher.</em></p>
            <p><strong className="text-white">c.</strong> Főnév + is + határozó: <em>She is here.</em></p>
          </div>
        </section>

        <section>
          <h3 className="font-semibold text-amber-400 mb-3">Határozatlan névelő (a / an)</h3>
          <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
            <li><strong>a</strong> — mássalhangzóval kezdődő szó előtt: <em>a car, a teacher</em></li>
            <li><strong>an</strong> — magánhangzóval kezdődő szó előtt: <em>an idea, an answer</em></li>
          </ul>
        </section>

        <section>
          <h3 className="font-semibold text-amber-400 mb-3">Határozott névelő (the)</h3>
          <p className="text-sm text-slate-300">
            <strong>the</strong> — mindkét szám, meghatározott dolgok esetén.
            Kiejtés: [ðə] mássalhangzó előtt, [ði] magánhangzó előtt.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-amber-400 mb-3">is → összevonások</h3>
          <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
            <li><em>he is</em> → <strong>he&apos;s</strong></li>
            <li><em>she is</em> → <strong>she&apos;s</strong></li>
            <li><em>it is</em> → <strong>it&apos;s</strong></li>
            <li><em>that is</em> → <strong>that&apos;s</strong></li>
          </ul>
        </section>

        <section>
          <h3 className="font-semibold text-amber-400 mb-3">Az angol mondat 4 alaptípusa</h3>
          <div className="overflow-x-auto">
            <table className="text-sm w-full text-slate-300">
              <thead>
                <tr className="border-b border-[#2d2d3f]">
                  <th className="text-left py-2 pr-4 text-white">Típus</th>
                  <th className="text-left py-2 pr-4 text-white">Alany</th>
                  <th className="text-left py-2 pr-4 text-white">Ige</th>
                  <th className="text-left py-2 text-white">Példa</th>
                </tr>
              </thead>
              <tbody className="space-y-1">
                <tr className="border-b border-[#2d2d3f]/50">
                  <td className="py-2 pr-4 text-green-400">Állító (+)</td>
                  <td className="py-2 pr-4">ABC</td>
                  <td className="py-2 pr-4">is</td>
                  <td className="py-2"><em>He is good.</em></td>
                </tr>
                <tr className="border-b border-[#2d2d3f]/50">
                  <td className="py-2 pr-4 text-blue-400">Kérdő (?)</td>
                  <td className="py-2 pr-4">ABC</td>
                  <td className="py-2 pr-4">Is + ABC</td>
                  <td className="py-2"><em>Is he good?</em></td>
                </tr>
                <tr className="border-b border-[#2d2d3f]/50">
                  <td className="py-2 pr-4 text-red-400">Tagadó (–)</td>
                  <td className="py-2 pr-4">ABC</td>
                  <td className="py-2 pr-4">is not / isn&apos;t</td>
                  <td className="py-2"><em>He is not good.</em></td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-amber-400">Kérdve-tagadó (?–)</td>
                  <td className="py-2 pr-4">ABC</td>
                  <td className="py-2 pr-4">Isn&apos;t + ABC</td>
                  <td className="py-2"><em>Isn&apos;t he good?</em></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h3 className="font-semibold text-amber-400 mb-3">Szórend és a (?) jelölési rendszer</h3>
          <div className="text-sm text-slate-300 space-y-2">
            <p><strong className="text-white">1-2-3 szórend:</strong> Alany → Állítmány → Tárgy/Határozó</p>
            <p>A <strong className="text-white">(?)</strong> jelölés kérdő mondatban a szórend megfordul: Ige → Alany.</p>
            <p>Példa: <em>Is this a good idea?</em> (Ez jó ötlet?)</p>
          </div>
        </section>
      </div>
    </div>
  );
}
