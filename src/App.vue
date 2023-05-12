<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";

export default {
  name: "Login",
  async created() {
    // await this.validate_session();
    this.valid_auth();
  },
  computed: {
    ...mapGetters("modAuth", ["get_error"])
  },
  methods: {
    ...mapActions("modAuth", ["validate_session"]),
    valid_auth() {
      if (this.get_error) {
        if (this.$route.name !== "HomeLogin") {
          return this.$router.push("/");
        }
      }
      this.valid_auth_is_valid();
    },
    valid_auth_is_valid() {
      const value = Boolean(localStorage.getItem('is-valid'))
      if (value) {
        const { core_role_code, new_pass } = this.user
        if (new_pass === 0) {
          if (core_role_code === 'business-partner') { return this.$router.push({ path: '/select-module' }) }
          return this.$router.push({ path: '/on-boarding' })
        }
      }
    }
  }
};
</script>
