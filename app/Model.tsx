import Image from "next/image";
import type { Stage } from "./art/scene";

export function Model({
  name,
  preload = false,
}: {
  name: Stage;
  preload?: boolean;
}) {
  return (
    <div className="visual" aria-hidden="true">
      <div className="model" data-model={name}>
        <Image
          src={"/" + (name === "finish" ? "fold" : name) + ".webp"}
          alt=""
          fill
          unoptimized
          preload={preload}
        />
      </div>
    </div>
  );
}
