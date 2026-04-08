import type {ReactNode} from "react";
import {clsx} from "clsx";

interface IPropsContainer {
    children: ReactNode;
    className?: string;
}

const Container = ({children, className}: IPropsContainer) => {
    return (
        <div className={clsx("max-w-[1310px] px-[30px] mx-auto", className)}>
            {children}
        </div>
    );
};

export default Container;