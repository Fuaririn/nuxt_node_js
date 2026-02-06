


export const useCharactersStore = defineStore('Characters', {
    state: () => ({
        Characters: ([
            { Id: "ysmahel", Img: "/images/Ysmahel.jpg", name: "Ysmahel", faction: "horde" },
            { Id: "ysmach", Img: "/images/Ysmach.jpg", name: "Ysmach", faction: "horde" },
            { Id: "ysmachl", Img: "/images/Ysmachl.jpg", name: "Ysmachl", faction: "horde" },
            { Id: "azulra", Img: "/images/Azulra.jpg", name: "Azulra", faction: "horde" },
            { Id: "liandrana", Img: "/images/Liandrana.jpg", name: "Liandrana", faction: "horde" },
            { Id: "kitsunai", Img: "/images/Kitsunai.jpg", name: "Kitsunai", faction: "horde" },
            { Id: "ohaca", Img: "/images/Ohaca.jpg", name: "Ohaca", faction: "horde" },
            { Id: "melicine", Img: "/images/Mélicine.jpg", name: "Mélicine", faction: "horde" },
            { Id: "tomoer", Img: "/images/Tomoer.jpg", name: "Tomoer", faction: "horde" },
            { Id: "arsenah", Img: "/images/Arsenah.jpg", name: "Arsenah", faction: "horde" },
            { Id: "charnac", Img: "/images/Charnac.jpg", name: "Charnac", faction: "horde" },
            { Id: "fuaririn", Img: "/images/Fuaririn.jpg", name: "Fuaririn", faction: "horde" },
            { Id: "eysei", Img: "/images/Eysei.jpg", name: "Eysei", faction: "horde" },
            { Id: "eonare", Img: "/images/Eonare.jpg", name: "Eonare", faction: "alliance" },
            { Id: "feanore", Img: "/images/Fëanore.jpg", name: "Fëanore", faction: "alliance" },
            { Id: "artemiss", Img: "/images/Artemiss.jpg", name: "Artemiss", faction: "alliance" },
            { Id: "leto", Img: "/images/Léto.jpg", name: "Léto", faction: "alliance" },
            { Id: "celebriane", Img: "/images/Celebriane.jpg", name: "Celebriane", faction: "alliance" },
        ])
    }),
    getters: {
        getpersonage_img: (state) => state.Characters.filter((el) => el.Img),
        getpersonage_name: (state) => state.Characters.filter((el) => el.name),

        getCharacterById: (state) => {
            return (Id: String) => state.Characters.find(c => c.Id === Id)
        },
    },
    actions: {

    }
})