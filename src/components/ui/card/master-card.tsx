import { EyeClosed } from "lucide-react";

const MasterCard = () => {
  return (
    <div className="w-full py-10">
      <div className="grid h-full w-full place-items-center p-2">
        <div className="portfolio relative h-70 w-full max-w-110 overflow-hidden rounded-4xl bg-neutral-800/90 px-5 py-7 shadow-2xl inset-shadow-sm inset-shadow-neutral-400 sm:h-74 dark:inset-shadow-neutral-700">
          <div className="card h-full w-full rounded-2xl bg-linear-to-tr from-neutral-300 via-neutral-400 to-neutral-300 shadow-2xl inset-shadow-sm shadow-neutral-300 inset-shadow-neutral-300 transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:rotate-2 dark:to-neutral-400 dark:shadow-neutral-400">
            <div className="flex items-center justify-between px-4 py-6 text-neutral-100">
              <div className="flex items-center gap-2">
                <div className="flex">
                  <div className="size-3.5 translate-x-1 rounded-full bg-red-600/80"></div>
                  <div className="z-40 size-3.5 rounded-full bg-orange-400/70"></div>
                </div>
                <h2 className="text-lg font-medium text-shadow-sm">
                  Master Card
                </h2>
              </div>

              <p className="text-sm font-medium">8213742-2847-03</p>
            </div>
          </div>
          <div className="inner-curve absolute bottom-0 left-0 z-50 h-2/3 w-full rounded-4xl bg-neutral-700 px-2 py-3.5 inset-shadow-sm inset-shadow-neutral-600">
            <div className="inner-curve size-full rounded-4xl border-2 border-dashed border-neutral-500/50 bg-neutral-600 px-5 pt-6 pb-10 inset-shadow-xs inset-shadow-neutral-700">
              <div className="flex items-center justify-between">
                <div className="size-4 rounded-full bg-neutral-700 inset-shadow-xs inset-shadow-neutral-800"></div>
                <div className="size-4 rounded-full bg-neutral-700 inset-shadow-xs inset-shadow-neutral-800"></div>
              </div>
              <div className="relative flex h-full flex-col justify-end">
                <h3 className="my-2 text-lg font-semibold text-neutral-400">
                  Limit Card
                </h3>
                <span className="absolute bottom-5 -left-2 font-light text-neutral-300">
                  $
                </span>

                <div className="flex gap-4">
                  <h1 className="text-3xl font-bold text-neutral-200">
                    {" "}
                    43,093.00
                  </h1>
                  <EyeClosed
                    className="cursor-pointer text-neutral-400"
                    size={20}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MasterCard;
