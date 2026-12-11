export const ScanCorners = () => {
  const base = "absolute h-5 w-5 border-primary";
  return (
    <>
      <span
        className={`${base} -left-2.5 -top-2.5 rounded-tl-[8px] border-l-[3px] border-t-[3px]`}
      />
      <span
        className={`${base} -right-2.5 -top-2.5 rounded-tr-[8px] border-r-[3px] border-t-[3px]`}
      />
      <span
        className={`${base} -bottom-2.5 -left-2.5 rounded-bl-[8px] border-b-[3px] border-l-[3px]`}
      />
      <span
        className={`${base} -bottom-2.5 -right-2.5 rounded-br-[8px] border-b-[3px] border-r-[3px]`}
      />
    </>
  );
};
