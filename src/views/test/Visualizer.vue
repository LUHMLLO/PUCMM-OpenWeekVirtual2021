<template>
    <div id="visualizer">

        <Navbar class="p-absolute top left w-100"/>

        <div id="visualizer-wrapper" class="h-100 w-100">
            <canvas id="threejs" class="vh:h-1000 vw:w-1000"></canvas>
        </div>

        <Footer class="p-absolute bottom left w-100"/>

    </div>
</template>

<script>
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
//import { ColladaLoader } from 'three/examples/jsm/loaders/ColladaLoader.js';
//import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
export default {
    name: 'Visualizer',
    data(){
        return{
            canvas_wrapper: null,
            canvas: null,
            scene: null,
            renderer: null,
            camera: null,
            controls: null,
            dirLight: null,

            model: null,
            model_children: [],
            model_tv1: null,
            model_tv2: null,
        }
    },
    created(){
        window.addEventListener("resize", this.onWindowsResize);
    },
    mounted(){
        this.createInstance()
    },
    destroyed() {
        window.removeEventListener("resize", this.onWindowsResize);
    },
    computed:{
        computed_childs: function() {
            return this.model_children
        }
    },
    methods:{

        setCanvas: function(){            
            this.canvas_wrapper = document.querySelector('#visualizer-wrapper');
            this.canvas = document.querySelector('#threejs');
        },
        
        setScene: function(){
            this.scene = new THREE.Scene();
            this.scene.background = new THREE.Color( 0xbfe3dd )
        },

        setRender: function(){
            this.renderer = new THREE.WebGLRenderer( { antialias: true, canvas: this.canvas,  } );
			this.renderer.setPixelRatio( window.devicePixelRatio );
			this.renderer.setSize( window.innerWidth, window.innerHeight );
			this.renderer.outputEncoding = THREE.sRGBEncoding;
			this.canvas_wrapper.appendChild( this.renderer.domElement );
        },

        setCamera: function(){
            this.camera = new THREE.PerspectiveCamera( 70, window.innerWidth / window.innerHeight, 1, 100 );
            //this.camera.position.set( 0, 0, 5 );
        },

        setControls: function(){
            this.controls = new OrbitControls( this.camera, this.renderer.domElement );
			this.controls.enablePan = false;
            this.controls.enableDamping = true;
            this.controls.dampingFactor = 0.1;

            this.controls.minPolarAngle = Math.PI/2;
            this.controls.maxPolarAngle = Math.PI/2;

            this.controls.maxAzimuthAngle = Math.PI * 0.3;  
            this.controls.minAzimuthAngle = - Math.PI * 0.3;

            this.controls.minDistance = 2; //4
            this.controls.maxDistance = 5; //6.5
        },

        setLights: function(){
            this.scene.add( new THREE.HemisphereLight( 0xffffff, 0x000000, 0.4 ) );
			this.dirLight = new THREE.DirectionalLight( 0xffffff, 1 );
			this.dirLight.position.set( 5, 2, 8 );
            this.scene.add( this.dirLight );
        },

        setModel: function(){
            let self = this;
            const loader = new GLTFLoader();
            const modelpath = '/test/stand.glb'
            loader.load( modelpath, function ( obj ) {

                self.model = obj.scene

                self.model.updateMatrixWorld();
                const box = new THREE.Box3().setFromObject(self.model);
                const size = box.getSize().length();
                const center = box.getCenter();
                self.model.position.x += (self.model.position.x - center.x);
                self.model.position.y += (self.model.position.y - center.y);
                self.model.position.z += (self.model.position.z - center.z);
                // self.camera.position.copy(center);
                // self.camera.position.x += size / 2.0;
                self.camera.position.y += size / 10;
                self.camera.position.z += size;
                self.camera.updateProjectionMatrix();
                self.camera.lookAt(center);
                
                self.model.traverse(child => {
                    switch(child.name){
                        case 'tv1':
                            self.setTextures(child)
                            break;
                        case 'tv2':             
                            self.setTextures(child)
                            break;
                        case 'facultad':             
                            //console.log(child)
                            break;
                        case 'carrera':             
                            //console.log(child)
                            break;
                        default:             
                            break;
                    }
                })

                self.scene.add( self.model );
                
            }, undefined, function ( error ) {
                console.error( error );
            } );
        },

        setTextures: function (child) {
            let texture = new THREE.TextureLoader().load('https://pucmm-open-week.s3.us-east-2.amazonaws.com/middle_0ab3851b40.png');
            
            
            let material = new THREE.MeshPhongMaterial({
                map: texture,
                shininess: 10
            });
            material.side = THREE.DoubleSide;
            
            this.setMaterial(this.model, child.name, material);
        },

        setMaterial: function (parent, type, mtl) {
            parent.traverse((o) => {
                if (o.name == type ) {
                    o.traverse((child) =>{
                        
                        if (child.isMesh) {
                            child.material = mtl;
                        }

                    })
                }
            });
        },


        animate: function(){            
            requestAnimationFrame(this.animate);
            this.renderer.render(this.scene, this.camera);
            this.controls.update();
        },
        onWindowsResize: function(){
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth , window.innerHeight);
        },


        createInstance: async function(){            
            await this.setCanvas(),
            await this.setScene(),
            await this.setRender(),
            await this.setCamera(),
            await this.setControls(),
            await this.setLights(),
            await this.setModel(),
            this.animate()
        }


    },
}
</script>