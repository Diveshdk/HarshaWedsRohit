/* Function photos shared by the family, in /public/images/events.
   Each entry: [width, height, crop focus, description]. */
export const eventPhotos = {
  ghritpaan: [620, 350, "55% 50%", "A brass bowl of ghee with a ritual spoon"],
  pithi: [1024, 768, "68% 40%", "Henna-covered hands with turmeric and bangles"],
  vinayak: [400, 600, "50% 28%", "A garlanded Ganesha idol surrounded by flowers"],
  mayra: [335, 597, "50% 55%", "A battisi box filled with thirty-two offerings"],
  sangeet: [1600, 1200, "50% 55%", "A lit stage and dance floor at night"],
  carnival: [1000, 700, "35% 60%", "An outdoor wedding venue dressed in red flowers and drapes"],
  baraat: [916, 611, "50% 60%", "Carved doors opening to a welcome with aarti plates"],
  varmala: [1254, 1254, "50% 45%", "A pair of rose garlands on a brass stand"],
  reception: [516, 387, "50% 55%", "A reception stage with a lotus backdrop and flowers"],
  panigrahan: [1121, 1403, "40% 55%", "Hands joined as water is poured during the wedding rites"],
  vidaai: [1600, 900, "66% 50%", "Water poured from a silver pot over joined hands"],
  "mayra-groom": [600, 400, "45% 50%", "A ceremonial thali with a decorated pot held above guests"],
  "nikasi": [625, 597, "72% 30%", "The golden towers of a temple"],
} as const;

export type EventPhotoKey = `event-${keyof typeof eventPhotos}`;
