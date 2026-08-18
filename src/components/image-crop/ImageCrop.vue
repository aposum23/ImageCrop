<script setup lang="ts">
import { onMounted, ref } from "vue";
import { CropModel } from "./model/crop-model.ts";

const cropWrapper = ref<SVGElement>();
const cropModel = ref(new CropModel());
let isMouseDown: boolean = false;

const cropClickHandler = (event: MouseEvent) => {
  if (cropWrapper.value) {
    isMouseDown = true;
    cropModel.value.clear();
    cropModel.value.addStartPoint(event.offsetX, event.offsetY);
    cropModel.value.addCurrentSizesLines(event.offsetX, event.offsetY);
    cropModel.value.addCurrentSizesSquares(event.offsetX, event.offsetY);
  }
}

const cropMouseUpHandler = (event: MouseEvent) => {
  isMouseDown = false;
  cropModel.value.addEndPoint(event.offsetX, event.offsetY);
}

const cropMouseMoveHandler = (event: MouseEvent) => {
  if(isMouseDown) {
    cropModel.value.changeSquaresPosition(event.offsetX, event.offsetY);
    cropModel.value.updateLines(event.offsetX, event.offsetY);
  } else {

  }
}

onMounted(() => {
  if (cropWrapper.value) {
    cropModel.value.setSvgWrapper(cropWrapper.value);
  }
});
</script>

<template>
  <div class="container">
    <span>Start X: {{ cropModel.start.x }} Start Y: {{ cropModel.start.y }} | End X: {{ cropModel.end.x }} End Y: {{ cropModel.end.y }} </span>
    <svg
        ref="cropWrapper"
        class="crop_wrapper"
        width="512"
        height="256"
        @mousedown="cropClickHandler"
        @mouseup="cropMouseUpHandler"
        @mousemove="cropMouseMoveHandler"
    >
    </svg>
  </div>
</template>

<style scoped>
.container {
  margin: auto;
  width: 800px;
  height: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 5px;
  background: #afafaf;
}

.crop_wrapper {
  background: #fff;
  background-image: url("../../assets/images/test.jpg");
  background-position: center;
  background-size: cover;
}
</style>
