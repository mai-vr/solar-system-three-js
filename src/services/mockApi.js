const planets = [
    {
        name: 'mercury',
        speed: 10.8,
        traslation: 170500,
        diameter: 4900,
        description: 'Beautiful planet for people.',
        texture: 'src/assets/mercury_textures.jpeg',
        distanceFromSun: 58
    },
    {
        name: 'venus',
        speed: 6.5,
        traslation: 126100,
        diameter: 12100,
        description: 'Not the tennis player, a planet.',
        texture: 'src/assets/venus_textures.jpeg',
        distanceFromSun: 108
    },
    {
        name: 'earth',
        speed: 1674,
        traslation: 107200,
        diameter: 12750,
        description: 'Where we live.',
        texture: 'src/assets/earth_textures.jpeg',
        distanceFromSun: 150
    },
    {
        name: 'mars',
        speed: 868,
        traslation: 86700,
        diameter: 6800,
        description: 'Elon Musk´s airbnb.',
        texture: 'src/assets/mars_textures.jpeg',
        distanceFromSun: 228
    },
    {
        name: 'jupiter',
        speed: 45300,
        traslation: 47000,
        diameter: 143000,
        description: 'Big and nice.',
        texture: 'src/assets/jupier_textures.jpeg',
        distanceFromSun: 778
    },
    {
        name: 'saturn',
        speed: 35500,
        traslation: 34700,
        diameter: 120500,
        description: 'The one with a ring.',
        texture: 'src/assets/saturn_textures.jpeg',
        distanceFromSun: 1430
    },
    {
        name: 'uranus',
        speed: 9300,
        traslation: 24500,
        diameter: 51100,
        description: 'No idea about this one.',
        texture: 'src/assets/uranus_textures.jpeg',
        distanceFromSun: 2870
    },
    {
        name: 'neptune',
        speed: 9600,
        traslation: 19600,
        diameter: 49500,
        description: 'Far far away.',
        texture: 'src/assets/neptune_textures.jpeg',
        distanceFromSun: 4500
    }
]

const sun = {
    name: 'sun',
    speed: 7100,
    diameter: 1400000,
    description: 'You need sunglasses here.',
    texture: 'src/assets/sun_textures.jpeg'
}

export { planets, sun }