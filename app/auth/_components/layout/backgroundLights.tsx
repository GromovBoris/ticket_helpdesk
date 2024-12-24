import { cn } from "~/lib/utils";

type TBackgroundLightsProps = {
  className?: string;
};

export function BackgroundLights({ className }: TBackgroundLightsProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute mx-auto size-full min-h-screen overflow-hidden",
        className,
      )}
    >
      <div className={"relative mx-auto h-full max-w-screen-xl"}>
        <div className="absolute bottom-0 left-0 h-[66vh] w-[66vw] -translate-x-1/2 translate-y-1/2 -rotate-6 rounded-[50%] opacity-25 blur-3xl">
          <div className="size-full rounded-full bg-gradient-radial from-blue-500 to-transparent" />
        </div>

        <div className="absolute right-0 top-0 h-[50vh] w-[50vw] -translate-y-1/2 translate-x-1/2 rotate-6 rounded-[50%] opacity-25 blur-3xl">
          <div className="size-full rounded-full bg-gradient-radial from-blue-500 to-transparent" />
        </div>
      </div>
    </div>
  );
}
