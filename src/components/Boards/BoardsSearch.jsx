import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const BoardsSearch = () => {
  return (
    <div className="relative max-w-md">
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-300"
      />

      <Input
        placeholder="Search boards..."
        className="h-12 border-white/10 bg-white/10 pl-11 text-white placeholder:text-violet-300"
      />
    </div>
  );
};

export default BoardsSearch;