export interface PhotoItem {
  src: { src: string; height: number; width: number; blurDataURL?: string } | string;
  caption: string;
  alt: string;
}

export const recipient = "Bhoomi";
export const fullRecipient = "Bhoomi Mishra";
export const sender = "Vivek Tiwari";

export const chapters = [
  { slug: "home", name: "Happy New Year" },
  { slug: "moments", name: "A few dates" },
  { slug: "photos", name: "Your little album" },
  { slug: "favourites", name: "Things you love" },
  { slug: "surprises", name: "2027 surprises" },
  { slug: "letter", name: "A letter for you" },
  { slug: "wish", name: "Make a wish" },
];

export const moments = [
  { date: "Ek pyaari si shuruaat", text: "Ek chhote se message se shuru hui baat, dheere-dheere ek khaas yaad ban gayi." },
  { date: "Woh pehli mulaqat", text: "Tumhe pehli baar dekha, aur tumhari muskaan yaad reh gayi." },
  { date: "Phir se saamne", text: "Kaafi waqt baad tum phir nazar aayi—aur woh pal dil ko achha laga." },
  { date: "Tumhara message", text: "Tumhara message aaya, aur screen dekhte hi chehre par smile aa gayi." },
];

export const photos: PhotoItem[] = [
  { src: "/photo4-optimized.webp", caption: "Pyaari si muskaan", alt: "Bhoomi smiling in a green outfit" },
  { src: "/portrait-1-optimized.webp", caption: "Ek pyaari si ada", alt: "Bhoomi smiling in a red and black outfit" },
  { src: "/portrait-2-optimized.webp", caption: "Thodi si shararat", alt: "Bhoomi smiling behind her hand" },
];

export const memoryPhoto: PhotoItem = {
  src: "/photo1-optimized.webp",
  caption: "That smile",
  alt: "Bhoomi smiling in a red shirt",
};

export const favourites = [
  {
    title: "KitKat",
    note: "Jab bhi mood off ho ya thakan lage, ek extra KitKat meri taraf se — bina kisi excuse ke.",
  },
  {
    title: "New cafés",
    note: "Kisi naye cute café mein tumhari pasand ki coffee, desserts, aur bina ghadi dekhe baatein.",
  },
  {
    title: "Mountains",
    note: "Pahadon ka sapna toh tumhara hai hi—filhaal thoda sa pahadi sukoon yahan le aaya hoon. Dua hai, iss saal tum sach mein un pahadon ke beech khadi ho, thandi hawa aur apni pyaari si muskaan ke saath.",
  },
  {
    title: "Dance",
    note: "Jab tum apni pasand ke gaane par muskura kar dance karti ho, toh lagta hai poori duniya wahin ruk gayi hai.",
  },
  {
    title: "Your Dream",
    note: "Tumhara apne sapnon ke liye passion dekh kar lagta hai ki ek din tumhara naam har jagah chamkega.",
  },
];

export const letter = [
  "Shuru mein socha tha, bas ek chhota sa Happy New Year message bhejunga. Phir laga, tumhare liye kuch aisa likhun jo padhkar tumhare chehre par ek pyaari si smile aa jaaye.",
  "Jab tumhara pehla message aaya tha, chehre par jo smile thi woh abhi bhi yaad hai. Dekho, iss baar message bhi lamba ho gaya! Bas tum padhkar thoda sa muskura do, toh meri saari mehnat safal.",
  "Aur jab tum apne dream ko sach hote dekho na, uss din khud pe khoob proud feel karna. Main uss din ke liye abhi se khush hoon.",
  "Happy New Year! Tumhare har chhote-bade sapne poore hon, aur har din tumhare liye nayi khushi lekar aaye.",
];

export const reasons = [
  {
    id: "card-1",
    tag: "01 • Your Vibe",
    title: "Tumhari Pyaari Si Smile",
    teaser: "Jo bina wajah bhi din bana de",
    secret: "Tumhari muskaan mein kuch toh khaas hai—use dekhkar dil halka ho jaata hai aur din apne aap behtar lagne lagta hai.",
  },
  {
    id: "card-2",
    tag: "02 • Worth the Wait",
    title: "Har Baat Ka Apna Waqt",
    teaser: "Kuch kahaniyan dheere se banti hain...",
    secret: "Kabhi kabhi thoda intezaar bhi khoobsurat hota hai—phir ek chhoti si baat bhi dil ke kareeb reh jaati hai.",
  },
  {
    id: "card-3",
    tag: "03 • Your Dream",
    title: "Tumhare Khoobsurat Sapne",
    teaser: "Jinhe tum dil se poora karogi",
    secret: "Tum jis lagan se apne sapnon ki taraf badhti ho, usse yakeen hota hai ki ek din tum apni manzil zaroor paa logi.",
  },
  {
    id: "card-4",
    tag: "04 • Pure Joy",
    title: "Tumhari Khulkar Wali Hasi",
    teaser: "Jab tum apni hi dhun mein hoti ho",
    secret: "Tumhe khulkar haste aur dance karte dekhkar bas yahi lagta hai—kaash yeh khushnuma pal thodi der aur thehar jaaye.",
  },
  {
    id: "card-5",
    tag: "05 • Little Escapes",
    title: "Coffee, Pahad Aur Tum",
    teaser: "Sukoon bhari baatein, apne se pal",
    secret: "Kabhi café ki window seat, kabhi pahadon ki thandi hawa—tum saath ho toh har jagah apni si lagti hai.",
  },
  {
    id: "card-6",
    tag: "06 • Always",
    title: "Naye Saal Ki Pyaari Si Dua",
    teaser: "Tum hamesha aise hi khush raho",
    secret: "Dua hai tumhari har subah umeed se bhari ho, har din mein khushi mile, aur har sapna tumhe manzil ke kareeb le jaaye.",
  },
];

export const vouchers = [
  {
    id: "treat-1",
    badge: "Sweet Break",
    title: "Unlimited KitKat Pass",
    note: "Jab bhi mood off ho ya thakan lage, ek extra KitKat meri taraf se — bina kisi excuse ke.",
  },
  {
    id: "treat-2",
    badge: "Café Hopping",
    title: "Coffee, Cake & Lambi Baatein",
    note: "Ek cozy café, tumhari favourite coffee aur kuch meethi si baatein—iss break mein ghadi dekhna mana hai.",
  },
  {
    id: "treat-3",
    badge: "2027 Wish",
    title: "Pahadon Wali Trip",
    note: "Thandi hawa, pahadon ka sunrise, aur dher saari photos — iss saal yeh mountain plan pakka.",
  },
  {
    id: "treat-4",
    badge: "Always Cheering",
    title: "Dream Cheerleader",
    note: "Tumhare dream ke safar ke har step par sabse pehle taali bajane wala main rahunga.",
  },
];
