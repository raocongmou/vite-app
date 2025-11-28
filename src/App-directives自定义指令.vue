<script lang="ts">
import { h, withDirectives, resolveDirective } from "vue";
export default {
  directives: {
    rao: {
      // created(el, bindings, VNode) {
      //   console.log(el);
      //   console.log(bindings);
      //   console.log(VNode);
      // }
    }
  },
  // setup() {
  //   // <div v-rao:keys.aaaa.bbbb="1000"></div>
  //   return () => {
  //    const rao: any = resolveDirective("rao");
  // [[directivesName, value, "bindingsArg", {modifiersKey1: booleanValue, modifiersKey2: booleanValue, ...}]]
  //    return withDirectives(h("div", null, "我是自定义指令标签"), [[rao, 1000, "keys", {aaaa: true, bbbb: true}]])
  //   }
  // }
}
</script>
<!-- <template>
  <div v-rao:keys.aaaa.bbbb="1000">我是自定义指令标签</div> 
</template>-->
