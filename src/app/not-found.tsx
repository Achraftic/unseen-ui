import type { Metadata } from "next";
import NotFoundSkyGlow from "@content/components/not-found/not-found-sky-glow";

export const metadata: Metadata = {
  title: "Not Found",
  description: "The page you are looking for does not exist.",
};

const NotFound = () => {
  const _repeatCount = 3;
  const _message = "page not found";

  return (
    <main
      id="main-content"
      className="flex h-screen flex-col items-center justify-center overflow-hidden text-center">
      <NotFoundSkyGlow />
    </main>
  );
};

export default NotFound;
