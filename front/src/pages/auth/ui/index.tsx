import Container from "@/shared/ui/container.tsx";
import Title from "@/shared/ui/title.tsx";
import {Auth} from "@/widgets/auth";
import Logo from "@/shared/ui/logo.tsx";

export const AuthPage = () => {
    return (
        <Container>
            <div className="max-w-[500px] mx-auto">
                <Logo/>
                <Title className="text-center text-3xl font-bold" type="h1">Добро пожаловать</Title>
                <Auth/>
            </div>
        </Container>
    );
};

