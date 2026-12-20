export function PageSkeleton({ label }: { label: string }) {
  return (
    <main className="ap-page" aria-busy="true">
      <div className="ap-wrap ap-skeleton">
        <p className="sr-only" role="status">{label}</p>
        <div className="ap-skel" style={{ height: 56, width: 'min(520px, 80%)' }} />
        <div className="ap-skel" style={{ height: 24, width: 'min(340px, 60%)' }} />
        <div className="ap-grid" style={{ marginTop: 32 }}>
          {[0, 1, 2].map(item => <div key={item} className="ap-skel" style={{ height: 360, borderRadius: 28 }} />)}
        </div>
      </div>
    </main>
  );
}
