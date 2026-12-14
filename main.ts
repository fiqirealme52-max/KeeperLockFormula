import { mkdirSync, writeFileSync } from "node:fs";

const entry = `1 LOCK Bram,71,lighthouse keeper: long nose,bushy white brows,missing left incisor;bald crown,white side-hair; navy oilskin#1B2A4A,cream#E8DCC3,red scarf#B03030; 6.5 heads,stooped; RIGHT-brow scar,lantern LEFT,never mirror.
2 REF front/3/4/profile/back,neutral/smile/shout,stand/walk/point,flat light. Paste verbatim every prompt:'Bram71,long nose,missing left incisor,bald crown,navy oilskin,red scarf,right scar,lantern left'.
3 SHOT [anchor][action][lens+move][light][3D clay][neg:no extra fingers/text/mirror]. Seed4242,ref.85/LoRA.7,lock clothes/prop/room,last frame=next first.
4 GATE 0s/mid/end score x/7 anchors;<6/flipped scar=regen,max3,simplify.
5 VOICE clone BRAM-01,pitch-2st,2.3w/s,.4s pauses; VO first,mouth to it; lip<=80ms,fix shift>regen mouth>re-record. Dialogue-14LUFS/peak-1dB,music-20,ambience-28,SFX on action.
6 QC 2x1080x1920,24->30fps,deflicker,fix hands/eyes; H.26412Mbps AAC192k.
7 FIX face drift>ref.9; outfit>hex+neg; voice>same ID; flicker>less motion+deflicker.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
