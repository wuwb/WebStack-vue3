<template>
  <div
    title=""
    class="webitem"
    :class="{ hover: item.hover ?? false }"
    @click="openweb(item.url)"
    :data-original-title="item.url"
    @mouseover="handleOverCard(item)"
    @mouseleave="handleLeaveCard(item)"
  >
    <div class="xe-comment-entry">
      <a class="xe-user-img">
        <img :src="item.logo" class="lozad img-circle" width="40" />
      </a>
      <div class="xe-comment">
        <a href="#" class="xe-user-name overflowClip_1">
          <strong>{{ item.title }}</strong>
        </a>
        <p class="overflowClip_2">{{ item.desc }}</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";

export type IWebItemCard = {
  title: string;
  url: string;
  desc?: string;
  logo?: string;
  hover?: boolean;
};

export default {
  name: "WebItemCard",
  props: {
    item: {
      required: true,
      type: Object as PropType<IWebItemCard>,
    },
  },
  methods: {
    handleOverCard(item: IWebItemCard) {
      item.hover = true;
    },
    handleLeaveCard(item: IWebItemCard) {
      item.hover = false;
    },
    openweb(url: string) {
      window.open(url, "_blank");
    },
  },
};
</script>

<style scoped>
.webitem {
  height: 86px;
  margin-bottom: 0px;
  padding: 15px;
  cursor: pointer;
  background-color: #fff;
  border-radius: 4px;
  border: 1px solid #e4ecf3;
  margin: 20px 0 0 0;
  transition: all 0.3s ease;
}
.webitem.hover {
  transform: translateY(-6px);
  box-shadow: 0 26px 40px -24px rgb(0 36 100 / 30%);
}
.webitem-url {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  padding-left: 65px;
  height: 15px;
  line-height: 15px;
  color: #666;
}
</style>
