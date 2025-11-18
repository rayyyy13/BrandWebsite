import { useState, useEffect, useRef } from 'react'

function App() {
  const [isLive, setIsLive] = useState(true)
  const [currentPage, setCurrentPage] = useState('home')
  const [showBrands, setShowBrands] = useState(false)
  const [selectedBrand, setSelectedBrand] = useState(null)
  const [selectedBrandDetections, setSelectedBrandDetections] = useState(null)
  const canvasRef = useRef(null)
  
  const STREAM_URL = 'ws://localhost:8082/stream'
  
  const carBrands = [
    { 
      name: 'Agya', 
      logo: 'https://logos-world.net/wp-content/uploads/2020/04/Toyota-Logo.png',
      founded: '2013',
      country: 'Japan',
      description: 'Toyota Agya adalah city car yang diproduksi khusus untuk pasar Indonesia. Merupakan hasil kerjasama antara Toyota dan Daihatsu, menawarkan efisiensi bahan bakar tinggi.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'Toyota Agya G', time: '08:15:20', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'Toyota Agya TRD', time: '13:40:15', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Aion', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/GAC_Aion_logo.svg/2560px-GAC_Aion_logo.svg.png',
      founded: '2017',
      country: 'China',
      description: 'GAC Aion adalah brand kendaraan listrik dari GAC Group China. Fokus pada teknologi EV canggih dengan desain futuristik dan performa tinggi.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400', model: 'Aion V', time: '09:25:33', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Alphard', 
      logo: 'https://logos-world.net/wp-content/uploads/2020/04/Toyota-Logo.png',
      founded: '2002',
      country: 'Japan',
      description: 'Toyota Alphard adalah MPV mewah premium yang menjadi simbol status di Asia. Menawarkan kenyamanan luar biasa dengan interior eksklusif dan teknologi canggih.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=400', model: 'Alphard 2.5G', time: '14:30:45', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400', model: 'Alphard Hybrid', time: '16:15:20', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Toyota', 
      logo: 'https://logos-world.net/wp-content/uploads/2020/04/Toyota-Logo.png',
      founded: '1937',
      country: 'Japan',
      description: 'Toyota Motor Corporation adalah produsen mobil terbesar di dunia. Dikenal dengan kualitas dan keandalan tinggi, Toyota menciptakan berbagai inovasi seperti sistem hybrid Prius.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1629897048514-3dd7414fe72a?w=400', model: 'Toyota Camry', time: '10:30:15', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400', model: 'Toyota Fortuner', time: '11:45:22', date: '2024-11-15' },
        { id: 3, image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400', model: 'Toyota Avanza', time: '14:20:08', date: '2024-11-15' },
        { id: 4, image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=400', model: 'Toyota Innova', time: '15:10:33', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Honda', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/honda-3-logo-png-transparent.png',
      founded: '1948',
      country: 'Japan',
      description: 'Honda Motor Co. dimulai sebagai produsen sepeda motor dan berkembang menjadi salah satu pembuat mobil terkemuka. Terkenal dengan mesin yang efisien dan teknologi VTEC.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400', model: 'Honda Civic', time: '09:15:42', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400', model: 'Honda CR-V', time: '12:30:18', date: '2024-11-15' },
        { id: 3, image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400', model: 'Honda Accord', time: '16:45:55', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Suzuki', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/suzuki-logo-png-transparent.png',
      founded: '1909',
      country: 'Japan',
      description: 'Suzuki Motor Corporation adalah produsen kendaraan kompak dan ekonomis. Spesialisasi pada mobil kecil yang efisien bahan bakar, sangat populer di pasar Asia.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'Suzuki Ertiga', time: '08:20:11', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'Suzuki Swift', time: '13:55:27', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Daihatsu', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/daihatsu-logo-png-transparent.png',
      founded: '1907',
      country: 'Japan',
      description: 'Daihatsu adalah anak perusahaan Toyota yang fokus pada kendaraan mini dan compact. Pelopor dalam teknologi mesin kecil yang hemat bahan bakar.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400', model: 'Daihatsu Xenia', time: '10:05:33', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400', model: 'Daihatsu Terios', time: '14:40:19', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Datsun', 
      logo: 'https://www.google.com/imgres?q=logo%20brand%20datsun%20png&imgurl=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fid%2Fa%2Fa1%2FDatsun_logo1.png&imgrefurl=https%3A%2F%2Fid.wikipedia.org%2Fwiki%2FBerkas%3ADatsun_logo1.png&docid=wRF3nOd3c64jVM&tbnid=WxC3heA70vHfXM&vet=12ahUKEwi80a213fiQAxX-WnADHfzDJjMQM3oECBgQAA..i&w=1024&h=556&hcb=2&ved=2ahUKEwi80a213fiQAxX-WnADHfzDJjMQM3oECBgQAA',
      founded: '2013',
      country: 'Japan',
      description: 'Datsun adalah brand entry-level dari Nissan yang diluncurkan kembali untuk pasar berkembang. Menawarkan mobil terjangkau dengan teknologi Nissan.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'Datsun GO', time: '08:25:40', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'Datsun Cross', time: '12:50:15', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Denza', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Denza_logo.svg/2560px-Denza_logo.svg.png',
      founded: '2010',
      country: 'China',
      description: 'Denza adalah joint venture antara BYD dan Mercedes-Benz yang fokus pada kendaraan listrik premium. Menggabungkan teknologi baterai BYD dengan desain Mercedes.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400', model: 'Denza D9', time: '11:15:30', date: '2024-11-15' },
      ]
    },
    { 
      name: 'DFSK', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/DFSK_logo.svg/2560px-DFSK_logo.svg.png',
      founded: '2003',
      country: 'China',
      description: 'Dongfeng Sokon (DFSK) adalah produsen kendaraan komersial dan SUV dari China. Terkenal dengan kendaraan yang terjangkau dan praktis untuk pasar Asia Tenggara.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'DFSK Glory 580', time: '09:40:25', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'DFSK Supercab', time: '14:20:50', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Mitsubishi', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/mitsubishi-motors-logo-png-transparent.png',
      founded: '1970',
      country: 'Japan',
      description: 'Mitsubishi Motors dikenal dengan teknologi 4WD dan SUV tangguh. Pelopor kendaraan listrik dengan model i-MiEV dan terkenal dengan Pajero dan Lancer Evolution.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400', model: 'Mitsubishi Pajero Sport', time: '11:25:44', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400', model: 'Mitsubishi Xpander', time: '15:30:12', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Nissan', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/nissan-6-logo-png-transparent.png',
      founded: '1933',
      country: 'Japan',
      description: 'Nissan Motor Co. adalah salah satu produsen mobil terbesar Jepang. Terkenal dengan GT-R dan teknologi ProPILOT untuk autonomous driving.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400', model: 'Nissan X-Trail', time: '09:50:28', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'Nissan Livina', time: '13:15:47', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Omoda', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Omoda_logo.svg/2560px-Omoda_logo.svg.png',
      founded: '2022',
      country: 'China',
      description: 'Omoda adalah sub-brand modern dari Chery yang menargetkan pasar global dengan desain sporty dan teknologi canggih. Fokus pada generasi muda dengan fitur smart connectivity.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'Omoda 5', time: '11:30:15', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'Omoda C5', time: '15:45:30', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Peugeot', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Peugeot_2021_logo.svg/2560px-Peugeot_2021_logo.svg.png',
      founded: '1810',
      country: 'France',
      description: 'Peugeot adalah produsen mobil tertua di dunia yang masih beroperasi. Terkenal dengan desain Prancis yang elegan, interior futuristik i-Cockpit, dan heritage balap WRC.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'Peugeot 3008', time: '10:20:40', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'Peugeot 5008', time: '14:35:25', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Range Rover', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Land_Rover_logo.svg/2560px-Land_Rover_logo.svg.png',
      founded: '1970',
      country: 'United Kingdom',
      description: 'Range Rover adalah puncak kemewahan SUV Inggris dengan kemampuan off-road luar biasa. Menggabungkan craftmanship premium dengan teknologi terrain response canggih.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400', model: 'Range Rover Evoque', time: '12:15:50', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400', model: 'Range Rover Sport', time: '16:30:15', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Renault', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Renault_2021_logo.svg/2560px-Renault_2021_logo.svg.png',
      founded: '1899',
      country: 'France',
      description: 'Renault adalah pioneer industri otomotif Prancis dengan heritage Formula 1 yang kuat. Terkenal dengan city car inovatif dan kendaraan listrik seperti Zoe.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'Renault Kwid', time: '08:35:20', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'Renault Triber', time: '13:50:45', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Sigra', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/daihatsu-logo-png-transparent.png',
      founded: '2016',
      country: 'Japan',
      description: 'Daihatsu Sigra adalah MPV compact yang dirancang untuk keluarga Indonesia. Menawarkan efisiensi bahan bakar tinggi dengan ruang kabin luas dan harga terjangkau.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'Daihatsu Sigra R', time: '09:15:30', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'Daihatsu Sigra X', time: '14:40:50', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Subaru', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Subaru_logo.svg/2560px-Subaru_logo.svg.png',
      founded: '1953',
      country: 'Japan',
      description: 'Subaru terkenal dengan mesin boxer dan sistem AWD symmetrical yang unik. Dominan dalam rally WRC dan dikenal dengan keamanan serta keandalan tinggi.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'Subaru Forester', time: '10:45:25', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'Subaru XV', time: '15:20:40', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Mazda', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/mazda-6-logo-png-transparent.png',
      founded: '1920',
      country: 'Japan',
      description: 'Mazda adalah satu-satunya produsen yang berhasil mengomersialkan mesin rotary (Wankel). Filosofi desain "Kodo" dan teknologi SKYACTIV menjadi ciri khasnya.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=400', model: 'Mazda CX-5', time: '10:35:19', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=400', model: 'Mazda 3', time: '14:50:36', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Isuzu', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/isuzu-logo-png-transparent.png',
      founded: '1916',
      country: 'Japan',
      description: 'Isuzu Motors adalah spesialis kendaraan komersial dan diesel. Terkenal dengan truk dan pickup yang tangguh serta mesin diesel yang efisien dan tahan lama.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400', model: 'Isuzu D-Max', time: '08:45:55', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400', model: 'Isuzu MU-X', time: '12:20:41', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Jeep', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Jeep_logo.svg/2560px-Jeep_logo.svg.png',
      founded: '1941',
      country: 'United States',
      description: 'Jeep adalah ikon SUV Amerika dan brand off-road legendaris. Wrangler dan Cherokee adalah simbol petualangan dan kemampuan off-road ekstrem.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400', model: 'Jeep Wrangler', time: '11:25:30', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400', model: 'Jeep Compass', time: '15:40:15', date: '2024-11-15' },
      ]
    },
    { 
      name: 'BMW', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/bmw-logo-png-transparent.png',
      founded: '1916',
      country: 'Germany',
      description: 'Bayerische Motoren Werke adalah produsen mobil mewah premium Jerman. Dikenal dengan slogan "Ultimate Driving Machine" dan teknologi iDrive yang inovatif.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400', model: 'BMW X5', time: '11:10:23', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400', model: 'BMW 3 Series', time: '15:55:14', date: '2024-11-15' },
      ]
    },
    { 
      name: 'BYD', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/BYD_Logo.svg/2560px-BYD_Logo.svg.png',
      founded: '2003',
      country: 'China',
      description: 'BYD (Build Your Dreams) adalah pemimpin global kendaraan listrik dari China. Produsen baterai terbesar dunia yang juga membuat mobil listrik dan hybrid inovatif.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400', model: 'BYD Seal', time: '10:20:15', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400', model: 'BYD Atto 3', time: '14:45:30', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Chery', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Chery_Logo.svg/2560px-Chery_Logo.svg.png',
      founded: '1997',
      country: 'China',
      description: 'Chery Automobile adalah salah satu produsen mobil terbesar China. Dikenal dengan inovasi teknologi dan ekspor ke lebih dari 80 negara di seluruh dunia.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'Chery Tiggo 7', time: '09:35:20', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'Chery Omoda 5', time: '13:50:45', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Mercedes', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/mercedes-benz-logo-png-transparent.png',
      founded: '1926',
      country: 'Germany',
      description: 'Mercedes-Benz adalah pelopor mobil modern dan standar keselamatan. Menciptakan mobil pertama di dunia dan terkenal dengan kemewahan serta teknologi cutting-edge.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400', model: 'Mercedes C-Class', time: '09:30:48', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400', model: 'Mercedes GLE', time: '13:45:29', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Audi', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Audi-Logo_2016.svg/2560px-Audi-Logo_2016.svg.png',
      founded: '1909',
      country: 'Germany',
      description: 'Audi AG adalah bagian dari Volkswagen Group yang fokus pada premium segment. Teknologi quattro AWD dan desain LED signature menjadi ikonnya.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1610768764270-790fbec18178?w=400', model: 'Audi A4', time: '10:15:37', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400', model: 'Audi Q5', time: '14:25:52', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Ayla', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/daihatsu-logo-png-transparent.png',
      founded: '2013',
      country: 'Japan',
      description: 'Daihatsu Ayla adalah city car yang diproduksi khusus untuk pasar Indonesia. Menawarkan desain compact dengan efisiensi bahan bakar tinggi untuk penggunaan urban.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'Daihatsu Ayla X', time: '09:10:25', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'Daihatsu Ayla R', time: '15:30:40', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Volkswagen', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/volkswagen-logo-png-transparent.png',
      founded: '1937',
      country: 'Germany',
      description: 'Volkswagen (mobil rakyat) adalah salah satu grup otomotif terbesar dunia. VW Beetle adalah salah satu mobil paling ikonik sepanjang masa dengan 21 juta unit terjual.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1622978147823-33d5e241e976?w=400', model: 'VW Golf', time: '11:40:16', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'VW Tiguan', time: '16:05:43', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Hyundai', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/hyundai-motor-company-logo-png-transparent.png',
      founded: '1967',
      country: 'South Korea',
      description: 'Hyundai Motor Company adalah produsen mobil terbesar Korea Selatan. Berkembang pesat dengan desain modern, garansi panjang, dan investasi besar di kendaraan listrik.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400', model: 'Hyundai Tucson', time: '09:25:31', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400', model: 'Hyundai Creta', time: '13:50:24', date: '2024-11-15' },
      ]
    },
    { 
      name: 'KIA', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/kia-logo-png-transparent.png',
      founded: '1944',
      country: 'South Korea',
      description: 'KIA Corporation (berarti "keluar dari Asia") adalah bagian dari Hyundai Motor Group. Transformasi desain dengan Peter Schreyer membawa KIA ke level premium.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=400', model: 'KIA Sportage', time: '10:55:18', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'KIA Seltos', time: '15:20:09', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Lexus', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Lexus_logo.svg/2560px-Lexus_logo.svg.png',
      founded: '1989',
      country: 'Japan',
      description: 'Lexus adalah brand mewah dari Toyota yang terkenal dengan kualitas build terbaik di kelasnya. Menawarkan kemewahan Jepang dengan keandalan legendaris Toyota.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400', model: 'Lexus RX', time: '13:20:45', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400', model: 'Lexus ES', time: '16:35:20', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Maserati', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Maserati_logo.svg/2560px-Maserati_logo.svg.png',
      founded: '1914',
      country: 'Italy',
      description: 'Maserati adalah produsen mobil sport mewah Italia dengan heritage balap yang kaya. Dikenal dengan mesin Ferrari-derived dan suara knalpot yang khas.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400', model: 'Maserati Ghibli', time: '14:45:30', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Chevrolet', 
      logo: 'https://cdn.freebiesupply.com/logos/large/2x/chevrolet-logo-png-transparent.png',
      founded: '1911',
      country: 'United States',
      description: 'Chevrolet adalah divisi dari General Motors dan ikon Amerika. Corvette dan Camaro adalah muscle car legendaris, simbol kekuatan otomotif Amerika.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400', model: 'Chevrolet Camaro', time: '11:35:42', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400', model: 'Chevrolet Trax', time: '14:10:56', date: '2024-11-15' },
      ]
    },
    { 
      name: 'Ford', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ford_logo_flat.svg/2560px-Ford_logo_flat.svg.png',
      founded: '1903',
      country: 'United States',
      description: 'Ford Motor Company didirikan Henry Ford dan merevolusi industri dengan jalur perakitan massal. Model T mengubah transportasi dunia, Mustang menjadi ikon budaya pop.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=400', model: 'Ford Ranger', time: '08:55:21', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=400', model: 'Ford Everest', time: '12:40:38', date: '2024-11-15' },
      ]
    },
    { 
      name: 'GAC', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/GAC_Motor_logo.svg/2560px-GAC_Motor_logo.svg.png',
      founded: '2008',
      country: 'China',
      description: 'GAC Motor (Guangzhou Automobile Group) adalah produsen mobil China yang berkembang pesat. Dikenal dengan desain modern dan teknologi hybrid serta elektrik.',
      detections: [
        { id: 1, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400', model: 'GAC GS8', time: '10:30:45', date: '2024-11-15' },
        { id: 2, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400', model: 'GAC Emkoo', time: '15:10:20', date: '2024-11-15' },
      ]
    },
  ]

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex flex-col">
      <nav className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-white font-bold text-xl">Brands Detection</span>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => setCurrentPage('home')}
                className={`${currentPage === 'home' ? 'text-white' : 'text-gray-300'} hover:text-blue-400 transition-colors font-medium`}
              >
                Home
              </button>
              <button 
                onClick={() => setCurrentPage('cameras')}
                className={`${currentPage === 'cameras' ? 'text-white' : 'text-gray-300'} hover:text-blue-400 transition-colors`}
              >
                About Brands
              </button>
              <button 
                onClick={() => setCurrentPage('settings')}
                className={`${currentPage === 'settings' ? 'text-white' : 'text-gray-300'} hover:text-blue-400 transition-colors`}
              >
                All Brands
              </button>
              <button 
                onClick={() => setCurrentPage('about')}
                className={`${currentPage === 'about' ? 'text-white' : 'text-gray-300'} hover:text-blue-400 transition-colors`}
              >
                About Us
              </button>
              <button 
                onClick={() => {
                  if(confirm('Apakah Anda yakin ingin logout?')) {
                    alert('Logout berhasil!')
                    setCurrentPage('home')
                  }
                }}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>

            <button className="md:hidden text-white p-2 hover:bg-gray-700 rounded-lg transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div className="flex-1 p-6 flex items-center justify-center relative z-20">
        {currentPage === 'home' && (
          <div className="w-full max-w-5xl">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-t-2xl px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-red-500 animate-pulse' : 'bg-gray-500'}`}></div>
                    {isLive && <div className="absolute inset-0 w-3 h-3 rounded-full bg-red-500 animate-ping"></div>}
                  </div>
                  <h1 className="text-2xl font-bold text-white">{isLive ? 'LIVE' : 'OFFLINE'}</h1>
                </div>
                <div className="text-sm text-gray-400">Camera 1 - Main Entrance</div>
              </div>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm border-x border-b border-gray-700 rounded-b-2xl p-4">
              <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
                <canvas 
                  ref={canvasRef}
                  className="absolute inset-0 w-full h-full"
                  style={{ display: isLive ? 'block' : 'none' }}
                />
                
                {!isLive && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <svg className="w-20 h-20 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                      </svg>
                      <p className="text-red-400 text-sm">Connection Lost</p>
                    </div>
                  </div>
                )}
                
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                  <div className="text-center">
                    <svg className="w-20 h-20 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <p className="text-gray-400 text-sm mb-2">Connecting to stream...</p>
                    <p className="text-gray-500 text-xs">{STREAM_URL}</p>
                  </div>
                </div>

                {isLive && (
                  <div className="absolute top-4 left-4">
                    <div className="bg-red-600 px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-lg">
                      <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                      <span className="text-white text-sm font-semibold">LIVE</span>
                    </div>
                  </div>
                )}

                <div className="absolute bottom-4 left-4">
                  <div className="bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                    <span className="text-white text-sm font-mono">{new Date().toLocaleTimeString('id-ID')}</span>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 flex gap-2">
                  <button 
                    onClick={() => setIsLive(!isLive)}
                    className="bg-black/60 backdrop-blur-sm hover:bg-black/80 text-white p-2 rounded-lg transition-all"
                  >
                    {isLive ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </button>
                  
                  <button className="bg-black/60 backdrop-blur-sm hover:bg-black/80 text-white p-2 rounded-lg transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="bg-gray-900/50 rounded-lg p-3">
                  <p className="text-gray-400 text-xs mb-1">Resolution</p>
                  <p className="text-white text-sm font-semibold">1920 x 1080</p>
                </div>
                
                <div className="bg-gray-900/50 rounded-lg p-3">
                  <p className="text-gray-400 text-xs mb-1">FPS</p>
                  <p className="text-white text-sm font-semibold">30</p>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3">
                  <p className="text-gray-400 text-xs mb-1">Bitrate</p>
                  <p className="text-white text-sm font-semibold">2.5 Mbps</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'about' && (
          <div className="w-full max-w-6xl">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8">
              <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-white mb-3">About Us</h1>
                <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-900/50 rounded-xl p-6">
                  <h2 className="text-xl font-bold text-white mb-4">Our Company</h2>
                  <p className="text-gray-300 leading-relaxed">
                    Brands Detection adalah platform surveillance modern yang menyediakan 
                    solusi monitoring kamera real-time dengan teknologi terkini.
                  </p>
                </div>

                <div className="bg-gray-900/50 rounded-xl p-6">
                  <h2 className="text-xl font-bold text-white mb-4">Our Mission</h2>
                  <p className="text-gray-300 leading-relaxed">
                    Menyediakan teknologi surveillance yang inovatif dan terjangkau 
                    untuk meningkatkan keamanan di berbagai sektor.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'cameras' && (
          <div className="w-full max-w-6xl">
            {!selectedBrand ? (
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8">
                <div className="text-center mb-10">
                  <h1 className="text-4xl font-bold text-white mb-3">About Brands</h1>
                  <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full"></div>
                  <p className="text-gray-400 mt-4">Klik pada brand untuk melihat detail informasi</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {carBrands.map((brand, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedBrand(brand)}
                      className="bg-gradient-to-br from-gray-700/50 to-gray-800/50 hover:from-blue-600/40 hover:to-blue-700/40 border border-gray-600 hover:border-blue-500 rounded-xl p-6 transition-all duration-300 text-center group shadow-lg hover:shadow-blue-500/20 hover:scale-105 cursor-pointer"
                    >
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-20 h-20 flex items-center justify-center bg-white rounded-xl p-2 group-hover:scale-110 transition-transform">
                          <img 
                            src={brand.logo} 
                            alt={brand.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <p className="text-white text-sm font-semibold group-hover:text-blue-300 transition-colors">{brand.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8">
                <button
                  onClick={() => setSelectedBrand(null)}
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Kembali ke daftar brand
                </button>

                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-48 h-48 bg-white rounded-2xl p-6 flex items-center justify-center shadow-xl">
                      <img 
                        src={selectedBrand.logo} 
                        alt={selectedBrand.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h1 className="text-4xl font-bold text-white mb-6">{selectedBrand.name}</h1>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="bg-gray-900/50 rounded-xl p-4">
                        <p className="text-gray-400 text-sm mb-1">Tahun Didirikan</p>
                        <p className="text-white text-xl font-bold">{selectedBrand.founded}</p>
                      </div>
                      
                      <div className="bg-gray-900/50 rounded-xl p-4">
                        <p className="text-gray-400 text-sm mb-1">Negara Asal</p>
                        <p className="text-white text-xl font-bold">{selectedBrand.country}</p>
                      </div>
                    </div>

                    <div className="bg-gray-900/50 rounded-xl p-6">
                      <h2 className="text-xl font-bold text-white mb-3">Tentang {selectedBrand.name}</h2>
                      <p className="text-gray-300 leading-relaxed">{selectedBrand.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {currentPage === 'settings' && (
          <div className="w-full max-w-6xl">
            {!selectedBrandDetections ? (
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8">
                <div className="text-center mb-10">
                  <h1 className="text-4xl font-bold text-white mb-3">All Brands</h1>
                  <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full"></div>
                  <p className="text-gray-400 mt-4">Klik pada brand untuk melihat deteksi mobil</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {carBrands.map((brand, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedBrandDetections(brand)}
                      className="bg-gradient-to-br from-gray-700/50 to-gray-800/50 hover:from-blue-600/40 hover:to-blue-700/40 border border-gray-600 hover:border-blue-500 rounded-xl p-6 transition-all duration-300 text-center group shadow-lg hover:shadow-blue-500/20 hover:scale-105 cursor-pointer"
                    >
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-20 h-20 flex items-center justify-center bg-white rounded-xl p-2 group-hover:scale-110 transition-transform">
                          <img 
                            src={brand.logo} 
                            alt={brand.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <p className="text-white text-sm font-semibold group-hover:text-blue-300 transition-colors">{brand.name}</p>
                        <span className="text-xs text-gray-400">{brand.detections?.length || 0} deteksi</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8">
                <button
                  onClick={() => setSelectedBrandDetections(null)}
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Kembali ke daftar brand
                </button>

                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-white rounded-xl p-2 flex items-center justify-center">
                    <img 
                      src={selectedBrandDetections.logo} 
                      alt={selectedBrandDetections.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-white">{selectedBrandDetections.name} - Deteksi Kendaraan</h1>
                    <p className="text-gray-400 mt-1">Total {selectedBrandDetections.detections?.length || 0} kendaraan terdeteksi</p>
                  </div>
                </div>

                {selectedBrandDetections.detections && selectedBrandDetections.detections.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {selectedBrandDetections.detections.map((detection) => (
                      <div 
                        key={detection.id}
                        className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 group"
                      >
                        <div className="relative aspect-video overflow-hidden">
                          <img 
                            src={detection.image} 
                            alt={detection.model}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute top-2 right-2 bg-green-600 px-2 py-1 rounded-md">
                            <span className="text-white text-xs font-semibold">DETECTED</span>
                          </div>
                        </div>
                        
                        <div className="p-4">
                          <h3 className="text-white font-bold text-lg mb-2">{detection.model}</h3>
                          
                          <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>{detection.date}</span>
                          </div>
                          
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{detection.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <svg className="w-20 h-20 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                    <p className="text-gray-400 text-lg">Belum ada deteksi kendaraan untuk brand ini</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <footer className="bg-gray-800/50 backdrop-blur-sm border-t border-gray-700 relative z-10">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center">
          <p className="text-gray-500 text-sm">© 2024 Brand Detections. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App