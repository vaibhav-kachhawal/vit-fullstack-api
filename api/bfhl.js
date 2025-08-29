const express = require('express');
const app = express();
app.use(express.json());

app.post('/bfhl', (req, res) => {
    try {
        
        const full_name = "vaibhav_kachhawal";
        const dob = "15062005";
        const email = "vaibhav.kachhawal2022@vitstudent.ac.in";
        const roll_number = "22BIT0356";

        let data = req.body.data || [];
        let even_numbers = [], odd_numbers = [];
        let alphabets = [], special_characters = [];
        let sum = 0;
        let concatAlpha = [];

        data.forEach(item => {
            if (/^\d+$/.test(item)) { 
                let n = parseInt(item, 10);
                n % 2 === 0 ? even_numbers.push(item) : odd_numbers.push(item);
                sum += n;
            } else if (/^[a-zA-Z]+$/.test(item)) { 
                alphabets.push(item.toUpperCase());
                concatAlpha.push(item);
            } else { 
                special_characters.push(item);
            }
        });

        
        let reversedAlpha = concatAlpha.join('').split('').reverse();
        let concat_string = reversedAlpha.map((ch, idx) =>
            idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()
        ).join('');

        res.status(200).json({
            is_success: true,
            user_id: `${full_name}_${dob}`,
            email: email,
            roll_number: roll_number,
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: sum.toString(),
            concat_string
        });
    } catch (error) {
        res.status(500).json({ is_success: false });
    }
});

module.exports = app;
