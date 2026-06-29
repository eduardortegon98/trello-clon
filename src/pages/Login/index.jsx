import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ParticlesBackground from "../../components/ParticlesBackground";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    navigate("/dashboard");
  };
  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden px-6 bg-[radial-gradient(circle_at_top,#A855F7_0%,#7C3AED_40%,#4C1D95_100%)]">
      <ParticlesBackground />
      <div className="relative z-10 w-full max-w-md space-y-10">
        <div className="space-y-2 text-center">
          <h1 className="text-6xl font-bold text-white">Boardly</h1>

          <p className="text-sm text-violet-100">
            Organiza tus proyectos de forma simple.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleLogin}>
          <Input
            type="text"
            placeholder="Username"
            className="h-12 rounded-xl border-none bg-white"
          />

          <Input
            type="password"
            placeholder="Password"
            className="h-12 rounded-xl border-none bg-white"
          />

          <Button
            className="
    h-12
    w-full
    rounded-xl
    border
    border-white/20
    bg-white/10
    backdrop-blur-md
    text-white
    font-semibold
    transition-all
    duration-300
    hover:bg-white/20
    hover:border-white/40
    hover:scale-[1.02]
    active:scale-[0.98]
  "
  type="submit2"
          >
            Login
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Login;
