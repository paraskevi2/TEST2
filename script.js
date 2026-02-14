const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffb3ba); // Set scene background to pink

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('canvas-container').appendChild(renderer.domElement);

const heartPattern = [
    [0,0,1,0,0,0,1,0,0],
    [0,1,1,1,0,1,1,1,0],
    [1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1],
    [0,1,1,1,1,1,1,1,0],
    [0,0,1,1,1,1,1,0,0],
    [0,0,0,1,1,1,0,0,0],
    [0,0,0,0,1,0,0,0,0]
];

const smileyPattern = [
    [0,0,1,0,0,1,0,0], 
    [0,0,0,0,0,0,0,0],
    [1,0,0,0,0,0,0,1], 
    [0,1,0,0,0,0,1,0],
    [0,0,1,0,0,1,0,0],
    [0,0,0,1,1,0,0,0], 
    [0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0]
];

const helloPattern = [
    [1,0,0,1, 0, 1,1,1,1, 0, 1,0,0,0, 0, 1,0,0,0, 0, 0,1,1,0], 
    [1,0,0,1, 0, 1,0,0,0, 0, 1,0,0,0, 0, 1,0,0,0, 0, 1,0,0,1],
    [1,1,1,1, 0, 1,1,1,0, 0, 1,0,0,0, 0, 1,0,0,0, 0, 1,0,0,1],
    [1,0,0,1, 0, 1,0,0,0, 0, 1,0,0,0, 0, 1,0,0,0, 0, 1,0,0,1],
    [1,0,0,1, 0, 1,1,1,1, 0, 1,1,1,1, 0, 1,1,1,1, 0, 0,1,1,0]
];

const itworksPattern = [
    [1,0, 1,1,1, 0, 1,0,0,0,1, 1,1,1,  1,1,1,  1,0,1,  1,1,1],
    [1,0, 0,1,0, 0, 1,0,1,0,1, 1,0,1,  1,0,1,  1,0,1,  1,0,0],
    [1,0, 0,1,0, 0, 1,0,1,0,1, 1,0,1,  1,1,1,  1,1,0,  1,1,1],
    [1,0, 0,1,0, 0, 1,0,1,0,1, 1,0,1,  1,0,1,  1,0,1,  0,0,1],
    [1,0, 0,1,0, 0, 1,1,1,1,1, 1,1,1,  1,0,1,  1,0,1,  1,1,1]
];

const cubeSize = 0.5;
const redMaterial = new THREE.MeshPhongMaterial({ color: 0xff0000 }); 
const blackMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 }); 
const blueMaterial = new THREE.MeshPhongMaterial({ color: 0x0000ff }); 
const itworksMaterial = new THREE.MeshPhongMaterial({ color: Math.random() * 0xffffff });

let currentPattern = heartPattern;
const modelGroup = new THREE.Group();
scene.add(modelGroup);

let colorChangeTimer = 0;


function buildModel() {
    while (modelGroup.children.length > 0) {
        modelGroup.remove(modelGroup.children[0]);
    }
    
    for (let z = 0; z < 3; z++) { 
        for (let y = 0; y < currentPattern.length; y++) {
            for (let x = 0; x < currentPattern[y].length; x++) {
                if (currentPattern[y][x] === 1) {
                    const cubeGeometry = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);
                    let material;
                    if (currentPattern === heartPattern) {
                        material = redMaterial;
                    } else if (currentPattern === smileyPattern) {
                        material = blackMaterial;
                    } else if (currentPattern === helloPattern) {
                        material = blueMaterial;
                    } else if (currentPattern === itworksPattern) {
                        material = itworksMaterial;
                    }
                    const cube = new THREE.Mesh(cubeGeometry, material);
                    cube.position.set(
                        (x - currentPattern[y].length / 2) * cubeSize,
                        (currentPattern.length - y - currentPattern.length / 2) * cubeSize,
                        z * cubeSize
                    );
                    modelGroup.add(cube);
                }
            }
        }
    }
}

buildModel();

const ambientLight = new THREE.AmbientLight(0x404040, 0.3);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
directionalLight.castShadow = true;
scene.add(directionalLight);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
camera.position.z = 10;

document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        if (currentPattern === heartPattern) {
            currentPattern = smileyPattern;
        } else if (currentPattern === smileyPattern) {
            currentPattern = helloPattern;
        } else if (currentPattern === helloPattern) {
            currentPattern = itworksPattern;
        } else {
            currentPattern = heartPattern;
        }
        buildModel();
    }
});


function animate() {
    requestAnimationFrame(animate);
    
   
    directionalLight.position.copy(camera.position).normalize().multiplyScalar(10);
    directionalLight.target = modelGroup; 

    modelGroup.rotation.y += 0.005; 
    
 
    if (currentPattern === itworksPattern) {
        colorChangeTimer += 0.016; 
        if (colorChangeTimer >= 0.5) {
            colorChangeTimer = 0;
            itworksMaterial.color.setHex(Math.random() * 0xffffff);
        }
    }
    
    controls.update();
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});