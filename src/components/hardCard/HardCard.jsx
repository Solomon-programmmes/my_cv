const HardCard = ({ children, styling }) => {
  return (
    <section className={`hard-card  grid bg-(--bg) grid-rows-[1fr_12fr_1fr] *:col-start-1 *:row-start-2 *:row-span-1 w-full h-fit rotate-1 border-(--border) p`}>
      <div className="relative">
        <div className="absolute bottom-15 right-15 w-[40%] *:block *:min-h-20 *:w-full *:mb-6 *:border-b-2 *:border-(--border)">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <span className="absolute top-1/2 left-1/2 w-0.5 h-[80%] -translate-x-1/2 -translate-y-1/2 bg-(--border)"></span>
      </div>

      <div className={`${styling} z-10 text-center justify-center flex flex-col items-center`}>{children}</div>
    </section>
  );
};

export default HardCard;
