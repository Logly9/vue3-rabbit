<script setup>
import HomeCategory from './components/HomeCategory.vue'
import HomeBanner from './components/HomeBanner.vue'
import HomeNew from './components/HomeNew.vue'
import HomeHot from './components/HomeHot.vue'
import Homeproduct from './components/HomeProduct.vue'
import HomePanel from './components/HomePanel.vue'
</script>

<template>
    <div class="container">
        <HomeCategory/>
        <HomeBanner/>
    </div>
    <HomeNew/>
    <HomeHot/>
    <Homeproduct/>
    <HomePanel title="新鲜好物" sub-title="1212">
        <div>
            slot1
        </div>
    </HomePanel>
    <HomePanel title="人气推荐" sub-title="2121">
        <div>
            slot2
        </div>
    </HomePanel>
</template>