import { ButtonsDemoCard } from "./buttons-demo-card";
import { InputsDemoCard } from "./inputs-demo-card";
import { InteractiveDemoCard } from "./interactive-demo-card";

export default function ComponentGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="mb-12 text-center">
          <h2 className="font-semibold text-3xl md:text-4xl">Beautifully crafted components</h2>
          <p className="mt-4 text-muted-foreground">
            A collection of premium components ready to drop into your project.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ButtonsDemoCard />
          <InputsDemoCard />
          <InteractiveDemoCard />
        </div>
      </div>
    </section>
  );
}
