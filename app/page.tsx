import { createClient } from '@vercel/postgres';
import Link from 'next/link';
import { Hero } from './components/hero';
import { Trophy, Medal, Award, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getTopTenFromDatabase(databaseUrl: string) {
  const client = createClient({ connectionString: databaseUrl });
  await client.connect();
  
  try {
    const { rows } = await client.query(`
      SELECT id, name, logo_url, website, stage, elo_score, match_count
      FROM funds
      ORDER BY elo_score DESC
      LIMIT 10
    `);
    return rows;
  } finally {
    await client.end();
  }
}

const getRankIcon = (index: number) => {
  if (index === 0) return <Trophy className="w-5 h-5 text-amber-500" />;
  if (index === 1) return <Medal className="w-5 h-5 text-slate-400" />;
  if (index === 2) return <Award className="w-5 h-5 text-amber-700" />;
  return null;
};

const getStageColor = (stageValue: string, rankerType: string) => {
  if (rankerType === 'ib') {
    if (stageValue === 'bulge bracket') return 'bg-blue-100 text-blue-800 border-blue-200';
    if (stageValue === 'elite boutique') return 'bg-purple-100 text-purple-800 border-purple-200';
    if (stageValue === 'middle market') return 'bg-green-100 text-green-800 border-green-200';
  } else if (rankerType === 'hf') {
    if (stageValue === 'multi-strategy') return 'bg-indigo-100 text-indigo-800 border-indigo-200';
    if (stageValue === 'long-short equity') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (stageValue === 'quantitative') return 'bg-cyan-100 text-cyan-800 border-cyan-200';
  } else {
    if (stageValue === 'early') return 'bg-green-100 text-green-800 border-green-200';
    if (stageValue === 'multi') return 'bg-blue-100 text-blue-800 border-blue-200';
    if (stageValue === 'late') return 'bg-purple-100 text-purple-800 border-purple-200';
  }
  return 'bg-slate-50 text-slate-600 border-slate-200';
};

const getStageLabel = (stageValue: string) => {
  const stageMap: Record<string, string> = {
    'early': 'Early Stage',
    'multi': 'Multi-Stage',
    'late': 'Late Stage',
    'bulge bracket': 'Bulge Bracket',
    'elite boutique': 'Elite Boutique',
    'middle market': 'Middle Market',
    'multi-strategy': 'Multi-Strategy',
    'long-short equity': 'L/S Equity',
    'quantitative': 'Quantitative',
  };
  return stageMap[stageValue] || stageValue;
};

export default async function Home() {
  // Fetch top 10 from each database
  const [vcFunds, ibFunds, hfFunds] = await Promise.all([
    getTopTenFromDatabase(process.env.POSTGRES_URL_VC!),
    getTopTenFromDatabase(process.env.POSTGRES_URL_IB!),
    getTopTenFromDatabase(process.env.POSTGRES_URL_HF!),
  ]);

  const categories = [
    {
      name: "Venture Capital Funds",
      href: process.env.NEXT_PUBLIC_VC_URL || "https://www.vc.corporateranker.com",
      funds: vcFunds,
      type: 'vc',
    },
    {
      name: "Investment Banks",
      href: process.env.NEXT_PUBLIC_IB_URL || "https://www.ib.corporateranker.com",
      funds: ibFunds,
      type: 'ib',
    },
    {
      name: "Hedge Funds",
      href: process.env.NEXT_PUBLIC_HF_URL || "https://www.hf.corporateranker.com",
      funds: hfFunds,
      type: 'hf',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      {/* Hero Section with Typewriter Effect */}
      <Hero />

      {/* Leaderboards Grid - reduced top margin */}
      <div className="max-w-7xl mx-auto mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div key={category.name} className="space-y-4">
              {/* Title as clickable link with animated underline and arrow */}
              <div className="flex justify-center">
                <Link 
                  href={category.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <h2 className="text-2xl font-bold text-slate-900 cursor-pointer inline-flex items-center gap-2 relative">
                    {category.name}
                    {/* Animated arrow */}
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                    {/* Animated underline - extends under entire title + arrow */}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-slate-900 transition-all duration-300 group-hover:w-full"></span>
                  </h2>
                </Link>
              </div>
              
              {/* Card with leaderboard - remove rounded corners */}
              <div className="bg-gray-50 overflow-hidden">
                <div className="divide-y divide-gray-200">
                  {category.funds.map((fund, index) => (
                    <div 
                      key={fund.id} 
                      className="flex items-center gap-4 py-4 px-4 hover:bg-gray-100 transition-colors"
                    >
                      {/* Rank */}
                      <div className="flex items-center justify-center w-10 flex-shrink-0">
                        {getRankIcon(index) || (
                          <span className="font-semibold text-slate-700 text-lg">{index + 1}</span>
                        )}
                      </div>

                      {/* Logo */}
                      {fund.logo_url ? (
                        <img
                          src={fund.logo_url}
                          alt={`${fund.name} logo`}
                          className="w-10 h-10 object-contain flex-shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                          <span className="font-semibold text-slate-700 text-sm">
                            {fund.name.charAt(0)}
                          </span>
                        </div>
                      )}

                      {/* Fund Info */}
                      <div className="flex-1 min-w-0">
                        <a 
                          href={fund.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-slate-900 hover:text-blue-600 truncate block transition-colors"
                        >
                          {fund.name}
                        </a>
                        <div className="flex flex-col sm:flex-row sm:gap-2 gap-1 mt-1 sm:items-center">
                          <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium border ${getStageColor(fund.stage, category.type)} w-fit`}>
                            {getStageLabel(fund.stage)}
                          </span>
                          <span className="text-xs text-slate-500">
                            {fund.match_count} {fund.match_count === 1 ? 'match' : 'matches'}
                          </span>
                        </div>
                      </div>

                      {/* ELO Score */}
                      <div className="text-right flex-shrink-0 w-16">
                        <div className="text-xl font-bold text-slate-900">
                          {fund.elo_score}
                        </div>
                        <div className="text-xs text-slate-500">ELO</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}