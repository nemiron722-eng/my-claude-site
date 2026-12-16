import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const ButtonWithIconDemo = () => (
  <Button
    asChild
    className="group relative h-12 w-fit cursor-pointer overflow-hidden rounded-full p-1 ps-6 pe-14 text-sm font-medium transition-all duration-500 hover:bg-primary hover:ps-14 hover:pe-6 focus-visible:ps-14 focus-visible:pe-6 motion-reduce:transition-none"
  >
    <a href="#contact">
      <span>Обсудить проект</span>
      <span
        aria-hidden="true"
        className="absolute right-1 flex size-10 items-center justify-center rounded-full bg-background text-foreground transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45 group-focus-visible:right-[calc(100%-44px)] group-focus-visible:rotate-45 motion-reduce:transition-none"
      >
        <ArrowUpRight size={16} />
      </span>
    </a>
  </Button>
);

export default ButtonWithIconDemo;
