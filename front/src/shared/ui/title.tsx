import React, {type ReactNode} from "react";

interface IPropsTitle {
    type: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    className?: string;
    children?: ReactNode;
}

const Title = (props: IPropsTitle) => {
    const {type, className, children} = props;

    return React.createElement(
        type,
        {className},
        children
    )
};

export default Title;