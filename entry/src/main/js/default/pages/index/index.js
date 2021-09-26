import router from '@system.router';

export default {
    data: {
        title: ""
    },
    onInit() {
        this.title = this.$t('strings.world');
    },
    jumpView() {
        router.push({
            uri: "pages/viewsample/viewsample"
        })
    },
    jumpAdapterView() {
        router.push({
            uri: "pages/listsample/listsample"
        })
    },
    jumpRecyclerView() {
        router.push({
            uri: "pages/recysample/recysample"
        })
    },
    jumpCurtainFlow() {
        router.push({
            uri: "pages/guideexample/guideexample"
        })
    },
}
