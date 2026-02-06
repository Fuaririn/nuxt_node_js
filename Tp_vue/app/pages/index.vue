<template>
    <div>
        <div class="title">Intro</div>
        <div class="intro">
            J'ai commencer wow avec mon premier personnage 
            il y a maintenant 17 ans de cela mon premier personages m'accompagnant dans toute mes avantures
            sur ces 17 longues année depuis mon nombre de personnages c'est grendement augmenter et d'autre
            sont venu s'ajouter à notre famille. Laisser moi donc vous présenter ma famille et mon premier
            et plus vieux compagnon d'aventure Ysmahel mon premier personage tout jeu vidéo confondue. 
            Malgrés les années j'ai gardé un maour particulier pour ma première race et facion 
            La race appellé les elfes de sang où sin'dorei.
        </div>
        <div class="title">
            <div>
                <NuxtLink to="/Originbloodelf">Le début des sin'dorei</NuxtLink>
            </div>
            <div>
                <NuxtLink to="/Ambiancebloodelf">L'ambaince de jeux des sin'dorei</NuxtLink>
            </div>
        </div>
        <div class="title">
            Lits des personages
        </div>

        <!-- ta navbar (doit emit update:modelValue) -->
        <Basenavigationbar v-model="activeTab" />

        <!-- GRID -->
        <div id="grid" class="character-list" >
            <Charactercard
                v-for="(c, i) in filteredCharacters"
                :key="i"
                :character="c"
                @select="selected = $event"
            />
        </div>

        <!-- (optionnel) : affichage simple quand tu cliques une card -->
        <div v-if="selected" id="selectedBox">
            <span class="text-white/70">Selection :</span>
            <span class="text-yellow-400 font-semibold">{{ selected.name }}</span>
        </div>
        
    </div>
</template>

<script setup>

const character = ref([
    {Img : "/images/Ysmahel.jpg" , name: "Ysmahel" , faction:"horde" },
    {Img : "/images/Ysmach.jpg" , name: "Ysmach" , faction:"horde" },
    {Img : "/images/Ysmachl.jpg" , name: "Ysmachl" , faction:"horde" },
    {Img : "/images/Azulra.jpg" , name: "Azulra" , faction:"horde" },
    {Img : "/images/Liandrana.jpg" , name: "Liandrana" , faction:"horde" },
    {Img : "/images/Kitsunai.jpg" , name: "Kitsunai" , faction:"horde" },
    {Img : "/images/Ohaca.jpg" , name: "Ohaca" , faction:"horde" },
    {Img : "/images/Mélicine.jpg" , name: "Mélicine" , faction:"horde" },
    {Img : "/images/Tomoer.jpg" , name: "Tomoer" , faction:"horde" },
    {Img : "/images/Arsenah.jpg" , name: "Arsenah" , faction:"horde" },
    {Img : "/images/Charnac.jpg" , name: "Charnac" , faction:"horde" },
    {Img : "/images/Fuaririn.jpg" , name: "Fuaririn" , faction:"horde" },
    {Img : "/images/Eysei.jpg" , name: "Eysei" , faction:"horde" },
    {Img : "/images/Eonare.jpg" , name: "Eonare" , faction:"alliance" },
    {Img : "/images/Fëanore.jpg" , name: "Fëanore" , faction:"alliance" },
    {Img : "/images/Artemiss.jpg" , name: "Artemiss" , faction:"alliance" },
    {Img : "/images/Léto.jpg" , name: "Léto" , faction:"alliance" },
    {Img : "/images/Celebriane.jpg" , name: "Celebriane" , faction:"alliance" },
])

const activeTab = ref("all")
const selected = ref(null)

const filteredCharacters = computed(() => {
    if (activeTab.value === "all") return character.value

    // si la card n’a pas "faction", elle ne sortira pas dans horde/alliance
    return character.value.filter((c) => (c.faction || "").toLowerCase() === activeTab.value)
})
</script>

<style lang="scss" >
body {
    @apply bg-gray-900; background: rgba(18, 18, 20, 0.95);
}

.title{
    @apply text-yellow-400 items-center  px-4 sm:px-6 h-14 flex items-center justify-center gap-8;
  background: rgba(18, 18, 20, 0.95);
  backdrop-filter: blur(10px);
    };

.intro{
    @apply text-yellow-400 items-center flex items-center justify-center gap-8 ;
    };    

// #grid{
//   @apply mx-auto max-w-6xl px-4 sm:px-6 pb-10;
// }
// 
.character-list {
    @apply grid grid-cols-3 gap-4;
}
</style>