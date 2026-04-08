import { ListTodo } from "lucide-react";

const Logo = () => {
    return (
        <div className="flex items-center font-bold text-2xl gap-3">
            <div className="bg-[#02261A] p-3 rounded-xl flex items-center justify-center">
                <ListTodo className="text-[#00CF85] w-6 h-6" />
            </div>
            TaskFlow
        </div>
    );
};

export default Logo;