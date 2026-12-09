<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <nav class="navbar horizontal-menu navbar-fixed-top navbar-minimal">
    <div class="navbar-inner">
      <div class="navbar-brand">
        <a href="#" class="logo">
          <img src="./assets/images/logo-collapsed@2x.png" width="24" alt="" />
          <span class="logo-text">网址导航</span>
        </a>
      </div>
      <div class="nav navbar-mobile">
        <div class="mobile-menu-toggle">
          <a href="#" data-toggle="mobile-menu-horizontal">
            <i class="fa-bars"></i>
          </a>
        </div>
      </div>
      <div class="navbar-mobile-clear"></div>
      <ul class="navbar-nav">
        <li>
          <router-link to="/">首页</router-link>
        </li>
        <li>
          <router-link to="/navs/default">默认导航</router-link>
        </li>
        <li>
          <router-link to="/navs/frontend">
            <span class="title">前端导航</span>
          </router-link>
        </li>
        <li>
          <router-link to="/navs/design">
            <span class="title">设计导航</span>
          </router-link>
        </li>
      </ul>
      <!-- <nav class="navbar user-info-navbar" role="navigation"> -->
      <ul class="nav nav-userinfo navbar-right">
        <li class="hidden-sm hidden-xs">
          <a href="https://blog.tongdelove.com" target="_blank">
            <span class="title">博客</span>
          </a>
        </li>
        <li class="hidden-sm hidden-xs">
          <a href="https://docs.tongdelove.com" target="_blank">
            <span class="title">文档</span>
          </a>
        </li>
      </ul>
      <!-- </nav> -->
    </div>
  </nav>
  <RouterView />
</template>

<style scoped>
.logo-expanded {
  display: flex;
}
.logo-text {
  margin-left: 10px;
  font-size: 18px;
  font-weight: 700;
}
@media screen and (max-width: 768px) {
  .logo-text {
    color: #fff;
  }
}
</style>
