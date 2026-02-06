export const useRessourceStore = defineStore('ressources', {
    state: () => ({
        rscMailobject: [
            { id: 'contact', label: 'Prise de contact', disabled: false }
        ]
    }),
    getters: {
        getNotDisabled: (state) => state.rscMailobject.filter((el) => !el.disabled)
    },
    actions: {
        login() {
            console.log('dsfdsf')
        }
    }
})