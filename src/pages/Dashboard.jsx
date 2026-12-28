export default function Dashboard({ site }) {
  const stats = [['নোটিশ', site.notices], ['শিক্ষক', site.teachers], ['গ্যালারি', site.gallery]];
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map(([name, list]) => (
        <div key={name} className="p-4 rounded-xl border border-brand-200">
          <div className="text-xs font-bold text-brand-900">{name}</div>
          <div className="text-2xl font-bold text-brand-600">{(list?.length || 0).toLocaleString('bn-BD')}</div>
        </div>
      ))}
    </div>
  );
}
