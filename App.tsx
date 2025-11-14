
import React from 'react';

// --- Icon Components ---

const UserIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
  </svg>
);

const AiBrainIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3.75H19.5M8.25 3.75V19.5M8.25 3.75C5.336 3.75 3 5.764 3 8.25v7.5C3 18.236 5.336 20.25 8.25 20.25M19.5 3.75C21.433 3.75 23 5.067 23 6.75v10.5C23 18.933 21.433 20.25 19.5 20.25h-11.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 7.5l-4.5 4.5 4.5 4.5m4.5-9l-4.5 4.5 4.5 4.5" />
  </svg>
);

const DocumentIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const ArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
  </svg>
);

const CheckCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.06-1.06L10.5 12.94l-1.72-1.72a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.06 0l4.5-4.5Z" clipRule="evenodd" />
    </svg>
);

const XCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clipRule="evenodd" />
    </svg>
);


const TopSection: React.FC = () => {
    return (
        <section className="relative">
            <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-10">生成AIの仕組みフロー</h2>
            <div className="grid md:grid-cols-3 gap-8 items-start">
                {/* 1. User */}
                <div className="text-center p-4">
                    <div className="flex justify-center items-center">
                        <UserIcon className="h-24 w-24 text-blue-500" />
                    </div>
                    <h3 className="text-xl font-bold mt-4 text-blue-800">1. ユーザー (学生)</h3>
                    <div className="mt-4 bg-blue-50 p-4 rounded-lg text-left text-sm text-gray-700">
                        <p className="font-semibold mb-2">お願い文（プロンプト）を送る</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>レポートのテーマ</li>
                            <li>条件 (文字数・文体など)</li>
                            <li>質問</li>
                        </ul>
                    </div>
                </div>

                <div className="absolute top-1/2 left-1/4 -translate-y-1/2 hidden md:block">
                     <ArrowIcon className="w-16 h-16 text-gray-300" />
                </div>
                 <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 hidden md:block">
                     <ArrowIcon className="w-16 h-16 text-gray-300" />
                </div>


                {/* 2. Generative AI */}
                <div className="text-center p-4 border-2 border-purple-300 bg-purple-50 rounded-2xl shadow-lg">
                    <div className="flex justify-center items-center">
                        <AiBrainIcon className="h-24 w-24 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-bold mt-4 text-purple-800">2. 生成AIの正体</h3>
                    <p className="text-purple-600 font-semibold mb-4">(次の単語予測マシン)</p>
                    <div className="space-y-3 text-left text-sm">
                        <div className="p-3 bg-white rounded-md border border-purple-200">
                            <h4 className="font-bold">記憶の塊</h4>
                            <p className="text-gray-600">ネットや本などの大量テキストから、言葉のパターンを学習</p>
                        </div>
                        <div className="p-3 bg-white rounded-md border border-purple-200">
                            <h4 className="font-bold">確率計算エンジン</h4>
                            <p className="text-gray-600">手前の文章を見て、次に来そうな単語を確率で予測</p>
                        </div>
                        <div className="p-3 bg-white rounded-md border border-purple-200">
                            <h4 className="font-bold">“もっともらしい文章”を作る</h4>
                            <p className="text-gray-600">正しさではなく、“それっぽさ”を最大化</p>
                        </div>
                    </div>
                     <div className="mt-4 p-3 bg-yellow-100 border-l-4 border-yellow-400 text-yellow-800 text-xs rounded-r-lg">
                        <strong>一言でいうと…</strong><br/>『手前の文章に対して一番続きそうな単語を予測し続けるマシン』
                    </div>
                </div>
                
                {/* 3. Output */}
                <div className="text-center p-4">
                    <div className="flex justify-center items-center">
                        <DocumentIcon className="h-24 w-24 text-green-500" />
                    </div>
                    <h3 className="text-xl font-bold mt-4 text-green-800">3. AIの出力</h3>
                    <div className="mt-4 bg-green-50 p-4 rounded-lg text-left text-sm text-gray-700">
                        <p className="font-semibold mb-2">“完成品”ではなく、たたき台を返す</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>レポートのたたき台</li>
                            <li>要約</li>
                            <li>箇条書きのアイデア</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

const MiddleSection: React.FC = () => {
    return (
        <section>
             <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-10">2つのキーワード</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {/* What is Generative AI? */}
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">生成AIとは？</h3>
                    <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                            <span className="text-blue-500 font-bold mr-2">1.</span>
                            <span>大量のテキストから“言葉のパターン”を学んだモデル</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-500 font-bold mr-2">2.</span>
                            <span>「次に来そうな単語」を予測して文章や画像を生み出す仕組み</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-blue-500 font-bold mr-2">3.</span>
                            <span>“意味を完璧に理解している存在”というより、“パターンに超詳しい存在”</span>
                        </li>
                    </ul>
                </div>

                {/* What is a Prompt? */}
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">プロンプトとは？</h3>
                    <p className="text-xl font-semibold bg-indigo-100 text-indigo-800 p-3 rounded-md">
                        AIにしてほしいことを伝える“指示文”
                    </p>
                    <p className="text-sm text-gray-600 mt-2 mb-6">
                        どんな答えの“平均”を取りに行くか決めるツマミ
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                            <XCircleIcon className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="font-bold text-red-700">悪いプロンプト例</h4>
                                <p className="text-gray-600 bg-red-50 p-2 rounded-md">「レポート書いて」</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="font-bold text-green-700">良いプロンプト例</h4>
                                <p className="text-gray-600 bg-green-50 p-2 rounded-md">
                                    「日本の少子化の原因と対策について、大学1年生向けに、2000字程度で、客観的な文体で書いて。最後に参考になりそうなキーワードも3つ出して。」
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};


const BottomSection: React.FC = () => {
    const okNgData = [
        { use: "テーマのアイデア出し", label: "OK", desc: "このテーマで論点を3つ教えて、など", isOk: true },
        { use: "参考文献を探すヒント", label: "OK", desc: "○○についての代表的な研究者やキーワードは？ など", isOk: true },
        { use: "自分で書いた文の推敲", label: "OK", desc: "この段落を、論文っぽい文体に整えて、など", isOk: true },
        { use: "AIが書いた文章をそのままコピペ", label: "NG", desc: "レポート全部書いて → そのまま提出、など", isOk: false },
        { use: "出典を確認せずにAIの文章をそのまま引用", label: "NG", desc: "『AIが言ってたから…』で終わる", isOk: false },
    ];

    return (
        <section>
             <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-10">AIとの上手な付き合い方：3つの本質</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-r-lg">
                    <h4 className="font-bold text-orange-800 flex items-center"><span className="text-2xl mr-2">⚠</span>本質①</h4>
                    <p className="text-sm text-gray-700 mt-1">AIは“もっともらしい文章”のプロ。事実は保証しない。</p>
                    <p className="text-xs text-orange-600 mt-2">自信満々にウソをつくことも (ハルシネーション)</p>
                </div>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                    <h4 className="font-bold text-blue-800 flex items-center"><span className="text-2xl mr-2">🎛️</span>本質②</h4>
                    <p className="text-sm text-gray-700 mt-1">プロンプトを変えると答えも変わる。質問の仕方がスキルになる。</p>
                </div>
                <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-r-lg">
                    <h4 className="font-bold text-green-800 flex items-center"><span className="text-2xl mr-2">✅</span>本質③</h4>
                    <p className="text-sm text-gray-700 mt-1">最終責任は人間。事実確認・引用元チェック・自分の言葉での書き直しは必須。</p>
                </div>
            </div>
            
            <div className="bg-gray-100 p-6 rounded-xl">
                 <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">レポートにおけるOK / NG例</h3>
                <div className="overflow-x-auto">
                    <div className="min-w-full bg-white rounded-lg shadow">
                         <div className="grid grid-cols-12 gap-4 p-4 bg-gray-200 font-bold text-gray-600 text-sm rounded-t-lg">
                            <div className="col-span-4">使い方</div>
                            <div className="col-span-2 text-center">ラベル</div>
                            <div className="col-span-6">説明</div>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {okNgData.map((item, index) => (
                                <div key={index} className="grid grid-cols-12 gap-4 p-4 items-center text-sm">
                                    <div className="col-span-4 font-semibold text-gray-800">{item.use}</div>
                                    <div className="col-span-2 flex justify-center">
                                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${item.isOk ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {item.isOk ? '✅ OK' : '❌ NG'}
                                        </span>
                                    </div>
                                    <div className="col-span-6 text-gray-600">{item.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 text-center bg-teal-600 text-white font-bold text-lg p-4 rounded-lg shadow-lg">
                <p>AIはカンニングペーパーではなく、“賢い相棒”として使おう！</p>
            </div>
        </section>
    );
};

const App: React.FC = () => {
    return (
        <div className="bg-slate-50 min-h-screen p-4 sm:p-8">
            <header className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 pb-2">
                    大学生のための生成AI入門講座
                </h1>
                <p className="text-lg text-gray-600 mt-2">生成AIとは何か？プロンプトとは何か？</p>
            </header>

            <main className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-6 sm:p-10 space-y-16 divide-y divide-gray-200">
                <TopSection />
                <MiddleSection />
                <BottomSection />
            </main>

            <footer className="text-center mt-12 text-gray-500 text-sm">
                <p>&copy; {new Date().getFullYear()} Generative AI Infographic. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default App;
