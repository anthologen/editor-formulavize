import { createApp } from "vue";

// Vuetify
import "vuetify/styles";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import { aliases, mdi } from "vuetify/iconsets/mdi-svg";

// @ts-expect-error: remove when vue3-tabs-component types are added
import { Tabs, Tab } from "vue3-tabs-component";

import App from "./App.vue";
import { initTelemetry } from "./telemetry/swetrix";

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: "light",
    themes: {
      light: {},
      dark: {},
    },
  },
  icons: {
    defaultSet: "mdi",
    aliases,
    sets: {
      mdi,
    },
  },
});

initTelemetry();

createApp(App)
  .use(vuetify)
  .component("tabs", Tabs)
  .component("tab", Tab)
  .mount("#app");
