import WalkingSprite from "@/components/WalkingSprite";
import PartnerSlot from "@/components/PartnerSlot";

export default function Home() {
  return (
    <main className="grid-bg relative min-h-screen overflow-hidden bg-dr-blue">
      {/* bloco cinza, o chão */}
      <div className="absolute inset-x-0 bottom-0 h-[44%] bg-dr-ground" />

      {/* botão press a button */}
      <button type="button" className="absolute inset-x-0 bottom-[19%] flex h-[9%] cursor-pointer items-center justify-center bg-[#2b2b2b] transition-colors duration-150 hover:bg-dr-red focus-visible:bg-dr-red">
        <img src="/images/titlescreen/pressstart.png" alt="Press A button" className="h-[55%] w-auto"/>
      </button>

      {/* cidade rolando para a esquerda em loop */}
      <div className="absolute bottom-[44%] left-0 w-full overflow-hidden">
        <div className="animate-city flex w-[200%]">
          <img src="/images/titlescreen/backgroundtitle.png" alt="" className="w-1/2"/>
          <img src="/images/titlescreen/backgroundtitle.png" alt="" className="w-1/2"/>
        </div>
      </div>

      {/* personagens, com os pés no chão */}
      <div className="absolute bottom-[45%] left-1/2 flex -translate-x-1/2 items-end">
        <WalkingSprite nome="hinata" className="w-[8vw]" />
        <PartnerSlot className="w-[8vw] -translate-x-1/4" />  
      </div>

      {/* título */}
      <img src="/images/titlescreen/titledanganronpa.png" alt="Danganronpa 2: Goodbye Despair"
       className="absolute left-1/2 top-[14%] w-[50%] -translate-x-1/2"/>
    </main>
  );
}