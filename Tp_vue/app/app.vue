<template>
  <div>
    <!-- <MainHeader />
    <BaseButton :text="text" @custom-click="oncustomClick" />
    {{ text }}
    <NuxtRouteAnnouncer />
    <NuxtWelcome /> -->
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>



const textButton = 'clique ici'
const oncustomClick = (value) => {
        console.log(value)
    }
</script>

<style lang="scss">
  body {
    margin: 0;
  }
</style>