<template>
  <div id="visualizer">
    <Navbar class="p-absolute top left w-100" />

    <div id="visualizer-wrapper" class="h-100 w-100">
      <canvas id="threejs" class="vh:h-1000 vw:w-1000"></canvas>
    </div>

    <NavigationBottom class="p-absolute bottom left w-100" />
  </div>
</template>

<script>
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
////////////////////////////////////////////////////////////////////////////////////////
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
//import { HalfFloatType } from "three";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { OutlinePass } from "three/examples/jsm/postprocessing/OutlinePass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { SMAAPass } from "three/examples/jsm/postprocessing/SMAAPass.js";
import { FXAAShader } from "three/examples/jsm/shaders/FXAAShader.js";
import { GammaCorrectionShader } from "three/examples/jsm/shaders/GammaCorrectionShader.js";
//import { SSAOShader } from "three/examples/jsm/shaders/SSAOShader.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
////////////////////////////////////////////////////////////////////////////////////////

export default {
  name: "Visualizer",
  data() {
    return {
      canvas_wrapper: null,
      canvas: null,
      scene: null,
      renderer: null,
      camera: null,
      controls: null,
      dirLight: null,
      spotLight: null,

      composer: null,
      outlinePass: null,

      intersects: null,
      obj: null,
      selectedObject: null,
      isZoomed: false,

      texture: null,
      material: null,
      model: null,
      model_children: [],
      model_tv1: null,
      model_tv2: null
    };
  },
  created() {
    window.addEventListener("resize", this.onWindowsResize);
    window.addEventListener("pointermove", this.intersects_OnPointerMove, false);
  },
  async mounted() {
    //let self = this;
    await this.createInstance();
  },
  destroyed() {
    window.removeEventListener("resize", this.onWindowsResize);
    window.location.reload();
  },
  computed: {
    DevicePixelRatio_G() {
      let ratio = 1;
      // To account for zoom, change to use deviceXDPI instead of systemXDPI
      if (window.screen.systemXDPI !== undefined && window.screen.logicalXDPI !== undefined && window.screen.systemXDPI > window.screen.logicalXDPI) {
        // Only allow for values > 1
        ratio = window.screen.systemXDPI / window.screen.logicalXDPI;
      }
      if (window.devicePixelRatio !== undefined) {
        ratio = window.devicePixelRatio;
      }
      return ratio;
    }
  },
  methods: {
    setCanvas: function () {
      this.canvas_wrapper = document.querySelector("#visualizer-wrapper");
      this.canvas = document.querySelector("#threejs");
    },

    setScene: function () {
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0xe8f5e9);
    },

    setRender: function () {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        powerPreference: "high-performance",
        antialias: false,
        stencil: false,
        depth: false,
        alpha: true
      });
      this.renderer.setPixelRatio(this.DevicePixelRatio_G);
      this.renderer.setSize(this.canvas_wrapper.clientWidth, this.canvas_wrapper.clientHeight);
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ReinhardToneMapping;
      this.renderer.toneMappingExposure = 1;
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.autoClear = false;
      this.canvas_wrapper.appendChild(this.renderer.domElement);
    },

    setCamera: function () {
      this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 1, 100);
      //this.camera.position.set( 0, 0, 5 );
    },

    setControls: function () {
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);

      this.controls.enableRotate = true;
      this.controls.enableZoom = true;
      this.controls.enablePan = false;
      this.controls.enableDamping = true;

      this.controls.dampingFactor = 0.5;
      //this.controls.rotateSpeed = 0.5;

      this.controls.minPolarAngle = Math.PI / 2;
      this.controls.maxPolarAngle = Math.PI / 2;

      this.controls.maxAzimuthAngle = Math.PI * 0.3;
      this.controls.minAzimuthAngle = -Math.PI * 0.3;

      this.controls.minDistance = 2; //2
      this.controls.maxDistance = 5; //5

      //this.controls.mouseButtons = {RIGHT: THREE.MOUSE.LEFT, MIDDLE: THREE.MOUSE.MIDDLE, LEFT: THREE.MOUSE.RIGHT};
    },

    setLights: function () {
      this.scene.add(new THREE.HemisphereLight(0x448aff, 0x795548, 1.75));
      this.dirLight = new THREE.DirectionalLight(0xf8f8f8, 4.5);
      this.dirLight.position.set(-50, 50, 50);
      this.dirLight.castShadow = true;
      this.dirLight.shadow.bias = -0.0001;
      this.dirLight.shadow.mapSize.width = 1024 * 4;
      this.dirLight.shadow.mapSize.height = 1024 * 4;
      this.scene.add(this.dirLight);
    },

    setPostProcessing: function () {
      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));

      this.outlinePass = new OutlinePass(new THREE.Vector2(this.canvas_wrapper.clientWidth, this.canvas_wrapper.clientHeight), this.scene, this.camera);
      this.outlinePass.visibleEdgeColor.set(0xf8f8f8);
      this.outlinePass.hiddenEdgeColor.set(0x030303);
      this.outlinePass.edgeStrength = 5;
      this.outlinePass.edgeGlow = 1;
      this.outlinePass.edgeThickness = 1;
      this.outlinePass.pulsePeriod = 5;
      this.composer.addPass(this.outlinePass);

      const effectFXAA = new ShaderPass(FXAAShader);
      effectFXAA.uniforms["resolution"].value.x = 1 / (this.canvas_wrapper.clientWidth * this.DevicePixelRatio_G);
      effectFXAA.uniforms["resolution"].value.y = 1 / (this.canvas_wrapper.clientHeight * this.DevicePixelRatio_G);
      effectFXAA.renderToScreen = true;
      this.composer.addPass(effectFXAA);

      const smaapass = new SMAAPass(this.canvas_wrapper.clientWidth, this.canvas_wrapper.clientHeight);
      smaapass.renderToScreen = true;
      this.composer.addPass(smaapass);

      const bloomPass = new UnrealBloomPass(new THREE.Vector2(this.canvas_wrapper.clientWidth, this.canvas_wrapper.clientHeight), 0.05, 0, 0);
      bloomPass.renderToScreen = true;
      this.composer.addPass(bloomPass);
      
      this.composer.addPass(new ShaderPass(GammaCorrectionShader));
    },

    setModel: function () {
      let self = this;
      const loader = new GLTFLoader();
      const modelpath = "/test/stand.glb";
      loader.load(
        modelpath,
        function (obj) {
          self.model = obj.scene;

          self.centerModel(self.model);

          self.model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
              if (child.material.map) child.material.map.anisotropy = 16;
            }
          });

          self.model.traverse((child) => {
            switch (child.name) {
              case "tv1":
                self.setTextures(child);
                break;
              case "tv2":
                self.setTextures(child);
                break;
              case "facultad":
                //console.log(child)
                break;
              case "carrera":
                //console.log(child)
                break;
              default:
                break;
            }
          });

          self.scene.add(self.model);
          //self.outlinePass.selectedObjects = self.model.children
        },
        undefined,
        function (error) {
          console.error(error);
        }
      );
    },

    setTextures: function (child) {
      this.texture = new THREE.TextureLoader().load("https://pucmm-open-week.s3.us-east-2.amazonaws.com/middle_0ab3851b40.png");
      this.texture.encoding = THREE.sRGBEncoding;
      this.material = new THREE.MeshPhongMaterial({
        map: this.texture,
        shininess: 10
      });
      this.material.side = THREE.DoubleSide;

      this.material.map.needsUpdate = false;

      this.setMaterial(this.model, child.name, this.material);
    },

    setMaterial: function (parent, type, mtl) {
      parent.traverse((o) => {
        if (o.name == type) {
          o.traverse((child) => {
            if (child.isMesh) {
              child.material = mtl;
            }
          });
        }
      });
    },

    animate: function () {
      requestAnimationFrame(this.animate);
      this.renderer.clear();
      this.composer.render();
      this.composer.render();
      this.controls.update();
    },
    onWindowsResize: function () {
      this.camera.aspect = this.canvas_wrapper.clientWidth / this.canvas_wrapper.clientHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(this.canvas_wrapper.clientWidth, this.canvas_wrapper.clientHeight);
      this.composer.setSize(this.canvas_wrapper.clientWidth, this.canvas_wrapper.clientHeight);
    },

    createInstance: async function () {
      await this.setCanvas(),
        await this.setScene(),
        await this.setRender(),
        await this.setCamera(),
        await this.setControls(),
        await this.setLights(),
        await this.setPostProcessing(),
        await this.setModel(),
        this.animate();
    },
    centerModel: function (model) {
      model.updateMatrixWorld();
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize().length();
      const center = box.getCenter();
      model.position.x += model.position.x - center.x;
      model.position.y += model.position.y - center.y;
      model.position.z += model.position.z - center.z;
      // this.camera.position.copy(center);
      this.camera.position.x += size / 20;
      this.camera.position.y += size / 10;
      this.camera.position.z += size;
      this.camera.updateProjectionMatrix();
      this.camera.lookAt(center);
    },
    intersects_OnPointerMove: function (event) {
      event.preventDefault();
      let raycaster = new THREE.Raycaster();
      let mouse = new THREE.Vector2();
      mouse.x = (event.clientX / this.canvas_wrapper.clientWidth) * 2 - 1;
      mouse.y = -(event.clientY / this.canvas_wrapper.clientHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, this.camera);

      this.intersects = raycaster.intersectObjects(this.model.children);
      this.obj;
      this.selectedObject = [];

      if (this.intersects.length > 0) {
        document.querySelector("html,body").style.cursor = "pointer";
        this.obj = this.intersects[0].object;
        this.selectedObject.push(this.obj);

        let self = this;
        this.obj.addEventListener(
          "pointerdown",
          function () {
            self.zoomToSelection(self.obj);
          },
          false
        );
      } else {
        document.querySelector("html,body").style.cursor = "default";
        this.obj = null;
      }

      this.outlineSelection(this.selectedObject);
    },
    outlineSelection: function (raycastedObject) {
      this.outlinePass.selectedObjects = raycastedObject;
    },
    zoomToSelection: function (raycastedObject, fitOffset = 2) {
      this.isZoomed = !this.isZoomed;
      if (this.isZoomed) {
        //console.log("lets zoom in")
        if (this.obj != null) {
          const box = new THREE.Box3();
          box.expandByObject(raycastedObject);

          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());

          const maxSize = Math.max(size.x, size.y, size.z);
          const fitHeightDistance = maxSize / (2 * Math.atan((Math.PI * this.camera.fov) / 360));
          const fitWidthDistance = fitHeightDistance / this.camera.aspect;
          const distance = fitOffset * Math.max(fitHeightDistance, fitWidthDistance);

          const direction = this.controls.target.clone().sub(this.camera.position).normalize().multiplyScalar(distance);

          this.controls.maxDistance = distance * 0;
          this.controls.target.copy(center);

          this.camera.near = distance / 100;
          this.camera.far = distance * 100;
          this.camera.updateProjectionMatrix();
          this.camera.position.copy(this.controls.target).sub(direction);
          this.controls.update();
        }
      } else {
        //console.log("lets zoom out");
        const box = new THREE.Box3();
        box.expandByObject(this.model);

        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const maxSize = Math.max(size.x, size.y, size.z);
        const fitHeightDistance = maxSize / (2 * Math.atan((Math.PI * this.camera.fov) / 360));
        const fitWidthDistance = fitHeightDistance / this.camera.aspect;
        const distance = fitOffset * Math.max(fitHeightDistance, fitWidthDistance);

        const direction = this.controls.target.clone().sub(this.camera.position).normalize().multiplyScalar(distance);

        this.controls.maxDistance = 5;
        this.controls.target.copy(center);

        this.camera.near = distance / 100;
        this.camera.far = distance * 100;
        this.camera.updateProjectionMatrix();
        this.camera.position.copy(this.controls.target).sub(direction);
        this.controls.update();
      }
    }
  }
};
</script>
