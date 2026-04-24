import * as THREE from 'three';
import { planets, sun as sunAPI } from './services/mockApi';
import { OrbitControls } from 'three/examples/jsm/Addons.js';

const width = window.innerWidth;
const height = window.innerHeight;
const renderer = new THREE.WebGLRenderer();
renderer.setSize(width, height);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100000);
camera.position.set(-90, 140, 140);
const orbit = new OrbitControls(camera, renderer.domElement);
orbit.update();

const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

const textureLoader = new THREE.TextureLoader();


const sunGeo = new THREE.SphereGeometry(sunAPI.diameter/2 * 0.00005, 36, 36);
const sunMat = new THREE.MeshBasicMaterial({map: textureLoader.load(sunAPI.texture)});
const sun = new THREE.Mesh(sunGeo, sunMat);
scene.add(sun);


function createPlanet(planet) {
    console.log(planet);
    const geo = new THREE.SphereGeometry(planet.diameter / 2 * 0.001, 36, 36);
    const mat = new THREE.MeshStandardMaterial({map: textureLoader.load(planet.texture)});

    const mesh = new THREE.Mesh(geo, mat);
    const obj = new THREE.Object3D();

    obj.add(mesh);
    scene.add(obj);
    mesh.position.x = planet.distanceFromSun * 0.7;

    const rotation = planet.speed * 0.0001;
    const traslation = planet.traslation * 0.0000001;

    return {mesh, obj, rotation, traslation};
}

const planetAnimation = planets.map(p => createPlanet(p));

const pointLight = new THREE.PointLight(0xFFFFFF, 2, 300);
pointLight.position.set(0, 0, 0);
scene.add(pointLight);

function animate() {
    sun.rotateY(sunAPI.speed * 0.00001);

    planetAnimation.forEach(a => {
        a.mesh.rotateY(a.rotation)
        a.obj.rotateY(a.traslation)
    })
    
    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate)
