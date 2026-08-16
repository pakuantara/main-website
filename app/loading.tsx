export default function Loading() {
  return (
    <div aria-hidden="true" className="fixed inset-0 z-[200] flex items-center justify-center bg-white">
      <span className="grid h-14 w-14 animate-spin place-items-center border border-black/10 text-2xl leading-none text-brand">
        &#x2318;
      </span>
    </div>
  );
}
