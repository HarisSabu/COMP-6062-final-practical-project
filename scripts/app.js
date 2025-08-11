console.log('JS loaded!!!');

const app = Vue.createApp({
    data() {
        return {
            studentName : 'Haris Sabu',
            userInfo: '',
            weatherInfo: {temperature:'',wind:'',description:''},
            city: 'London',
            province: 'Ontario',
            country: 'Canada',
            DictionaryFormInfo:{ word:'', phonetic:'',definition:'' }
        };
    },
    methods: {
        fetchUserInfo() {
                fetch('https://comp6062.liamstewart.ca/random-user-data')
                .then(response => {
                    if (response.ok){
                    return response.json();
                    }
                    else {
                        console.log('Error occured. Try again..!');
                    }
                })
                .then(data => {
                    this.userInfo = data;
                })
                .catch(error => {
                    console.log(error);
                });
            },
            getWeatherInfo() {
                    fetch('https://comp6062.liamstewart.ca/weather-data?city=Toronto&province=ONtario&country=Canada')
                    .then(response => {
                        if (response.ok){
                        return response.json();
                        }
                        else {
                            console.log('Error occured. Try again..!');
                        }
                    })
                    .then(data => {
                        this.weatherInfo = data;
                    })
                    .catch(error => {
                        console.log(error);
                    });
                }, 
            DictionaryWordInfo() {
                fetch('https://comp6062.liamstewart.ca/api/define?word=Bottle', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(this.DictionaryFormInfo)
                })
                .then(response => response.json())
                .then(data => {
                    this.DictionaryFormInfo = data;
                })
                .catch(error => console.log(error));
            },
    }, 
    created() {
        this.fetchUserInfo();
        this.getWeatherInfo(); 
    },
});
app.mount('#app');