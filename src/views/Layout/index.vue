<script setup>
import LayoutNav from './components/LayoutNav.vue';
import LayoutHeader from './components/LayoutHeader.vue';
import LayourFooter from './components/LayourFooter.vue';
</script>

<template>
    <LayoutNav />
    <LayoutHeader />
    <RouterView />
    <LayourFooter />
</template>