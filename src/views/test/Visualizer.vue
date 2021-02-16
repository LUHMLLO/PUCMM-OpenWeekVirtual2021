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
import { HalfFloatType } from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { BloomEffect, EffectComposer, EffectPass, RenderPass } from "postprocessing";
import { OutlinePass } from "three/examples/js/postprocessing/OutlinePass.js";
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
      texture: null,
      material: null,
      model: null,
      model_children: [],
      model_tv1: null,
      model_tv2: null,
      raycaster: null,
      mouse: null,
      intersected: null
    };
  },
  created() {
    window.addEventListener("resize", this.onWindowsResize);
    window.addEventListener("mousemove", this.intersectedMouseMove, false);
  },
  async mounted() {
    //let self = this;
    await this.createInstance();
  },
  destroyed() {
    window.removeEventListener("resize", this.onWindowsResize);
    window.location.reload();
  },
  updated() {},
  computed: {
    computed_childs: function () {
      return this.model_children;
    },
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
        antialias: true,
        stencil: false,
        depth: false,
        alpha: true
      });
      this.renderer.setPixelRatio(this.DevicePixelRatio_G);
      this.renderer.setSize(this.canvas_wrapper.clientWidth, this.canvas_wrapper.clientHeight);
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ReinhardToneMapping;
      this.renderer.toneMappingExposure = 0.7;
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.canvas_wrapper.appendChild(this.renderer.domElement);
    },

    setCamera: function () {
      this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 1, 100);
      //this.camera.position.set( 0, 0, 5 );
    },

    setControls: function () {
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enablePan = false;
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.1;

      this.controls.minPolarAngle = Math.PI / 2;
      this.controls.maxPolarAngle = Math.PI / 2;

      this.controls.maxAzimuthAngle = Math.PI * 0.3;
      this.controls.minAzimuthAngle = -Math.PI * 0.3;

      this.controls.minDistance = 2; //2
      this.controls.maxDistance = 6; //5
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
      this.composer = new EffectComposer(this.renderer, {
        frameBufferType: HalfFloatType
      });
      this.composer.addPass(new RenderPass(this.scene, this.camera));

      //const fxaaPass = new ShaderPass( FXAAShader );
      //let pixelRatio = this.renderer.getPixelRatio();
      //fxaaPass.uniforms[ 'resolution' ].value.x = 1 / ( window.innerWidth * pixelRatio );
      //fxaaPass.uniforms[ 'resolution' ].value.y = 1 / ( window.innerHeight * pixelRatio );

      const outlinePass = new OutlinePass(new THREE.Vector2(this.canvas_wrapper.clientWidth, this.canvas_wrapper.clientHeight), this.scene, this.camera);
      outlinePass.renderToScreen = true;
      this.composer.addPass( outlinePass );

      const bloomEffect = new BloomEffect();
      bloomEffect.blur = 0.2;
      bloomEffect.intensity = 0.2;
      bloomEffect.filter = true;

      const effectPass = new EffectPass(this.camera, bloomEffect);
      effectPass.renderToScreen = true;
      this.composer.addPass(effectPass);
    },

    setModel: function () {
      let self = this;
      const loader = new GLTFLoader();
      const modelpath = "/test/stand.glb";
      loader.load(
        modelpath,
        function (obj) {
          self.model = obj.scene;

          self.model.updateMatrixWorld();
          const box = new THREE.Box3().setFromObject(self.model);
          const size = box.getSize().length();
          const center = box.getCenter();
          self.model.position.x += self.model.position.x - center.x;
          self.model.position.y += self.model.position.y - center.y;
          self.model.position.z += self.model.position.z - center.z;
          // self.camera.position.copy(center);
          // self.camera.position.x += size / 2.0;
          self.camera.position.y += size / 10;
          self.camera.position.z += size;
          self.camera.updateProjectionMatrix();
          self.camera.lookAt(center);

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

    intersects: function () {
      let self = this;      
      this.raycaster = new THREE.Raycaster(),
      this.mouse = new THREE.Vector2(),
      // update the picking ray with the camera and mouse position
      this.raycaster.setFromCamera(this.mouse, this.camera);
      // calculate objects intersecting the picking ray
      this.intersected = this.raycaster.intersectObjects(this.scene.children);

      for (let i = 0; i < this.intersected.length; i++) {
        self.intersected[i].object.material.color.set(0xff0000);
        console.log("intersected")
        console.log(self.intersected[i].object)
      }
    },
    intersectedMouseMove: function (event) {
      // calculate mouse position in normalized device coordinates
      // (-1 to +1) for both components
      this.mouse.x = (event.clientX /this.canvas_wrapper.clientWidth) * 2 - 1;
      this.mouse.y = -(event.clientY / this.canvas_wrapper.clientHeight) * 2 + 1;
    },

    animate: function () {
      requestAnimationFrame(this.animate);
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
        await this.intersects(),
        this.animate();
    }
  }
};
</script>
