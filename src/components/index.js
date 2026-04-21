//把components中所有的组件全局化注册 用插件
import ImageView from './imageView/index.vue'
import Sku from './XtxSku/index.vue'

export const componentPlugin = {
    install(app){
        app.component('XtxImageView',ImageView)
        app.component('XtxSku',Sku)
    }
}