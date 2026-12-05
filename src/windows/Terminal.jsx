
import WindowWrapper from "../components/WindowWrapper";
import { techStack } from "#constants/index.js";
import { Check, Flag } from "lucide-react";
import WindowControls from "#components/WindowControls";

const Terminal = () => {
    return (
        <div className="h-full">
            <div
                id="window-header"
                className="flex items-center justify-between px-4 py-3 rounded-t-lg bg-soft border-b border-line select-none text-sm text-muted"
            >
                <WindowControls target="terminal" />
                <h2 className="font-bold text-lg text-fg">
                    Technical Skills
                </h2>
                <div className="w-10" />
            </div>

            <div className="p-4 bg-surface rounded-b-lg">
                <p className="font-mono text-sm">
          <span className="font-bold text-accent">
            sonam@sonamos %
          </span>{" "}
                    show tech stack
                </p>

                <div className="flex items-center mt-4 mb-2 font-medium text-muted">
                    <p className="w-32">Category</p>
                    <p>Technologies</p>
                </div>

                <ul className="py-2 my-2 border-y border-dashed space-y-3">
                    {techStack.map(({ category, items }) => (
                        <li
                            key={category}
                            className="flex items-start my-3 text-sm"
                        >
                            <Check className="text-ok w-5 shrink-0" size={18} />

                            <h3 className="w-32 shrink-0 font-bold text-ok">
                                {category}
                            </h3>

                            <ul className="flex flex-wrap gap-x-1 text-fg">
                                {items.map((item, index) => (
                                    <li key={item}>
                                        {item}
                                        {index !== items.length - 1 && ","}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>

                <div className="text-ok space-y-2 text-sm">
                    <p className="flex items-center gap-2">
                        <Check size={18} />
                        {techStack.length} skill categories loaded successfully
                    </p>

                    <p className="text-fg flex items-center gap-2">
                        <Flag size={15} fill="black" />
                        System status: Online
                    </p>
                </div>
            </div>
        </div>
    );
};

const TerminalWindow = WindowWrapper(Terminal, "terminal");

export default TerminalWindow;
