// export const userUserStore = defineStore('user', {
//     state: () => ({
//         profile: null,
//         games: [],
//         socials: [],

//     }),
//     getters: {
//         isauthenticated: (state) => !!state.profile
//     },
//     actions: {
//         loadUser: () => {
//             // va appler une api
//             // et va stocker dans mon state l'user
//         }
//     }
// })

export const userUserStore = defineStore('user', () => {
    const profile = ref(null)
    const games = ref([])
    const socials = ref([])

    const isauthenticated = computed(() => !!profile.value)

    const loadUser = () => {
        //va appler une api
        // et va stocker dans mon state l'user
    }

    return {
        profile,
        games,
        socials,
        isauthenticated,
        loadUser
    }

})
