<template>
  <div>
    <h4 class="text-gray">
      <i class="linecons-tag" :id="transName(item)"></i>{{ transName(item) }}
    </h4>
    <div class="row">
      <div class="col-sm-3" v-for="(web, idx) in item.web" :key="idx">
        <WebItemCard :item="web" />
      </div>
    </div>
    <br />
  </div>
</template>

<script lang="ts">
import type { IWebItemCard } from "./WebItemCard.vue";
import WebItemCard from "./WebItemCard.vue";
import type { PropType } from "vue";

export type IWebItem = {
  name: string;
  en_name: string;
  icon?: string;
  web?: IWebItemCard[];
  children?: IWebItem[];
  is_hot?: boolean;
};

export default {
  name: "WebItem",
  props: {
    item: {
      required: true,
      type: Object as PropType<IWebItem>,
    },
    transName: {
      required: true,
      type: Function,
    },
  },
  components: {
    WebItemCard,
  },
};
</script>

<style scoped>
i {
  margin-right: 7px;
}
</style>
