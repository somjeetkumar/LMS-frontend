import api from "../../../../services/api";

export const handleBuyCourse = async (course) => {
    
    try {

        const loaded = await loadRazorpayScript();

        if (!loaded) {
            alert("Razorpay SDK Failed To Load");
            return;
        }

        const res = await api.post(
            `/study/buy-course/${course}/`
        );

        const {
            order_id,
            amount,
            key
        } = res.data;





        const options = {

    key: key,

    amount: amount,

    currency: "INR",

    name: "Study Platform",

    description: course.title,

    order_id: order_id,

handler: async function (response) {

    try {

        const verifyRes = await api.post(
            "/study/verify-payment/",
            {
                razorpay_order_id:
                    response.razorpay_order_id,

                razorpay_payment_id:
                    response.razorpay_payment_id,

                razorpay_signature:
                    response.razorpay_signature
            }
        );

        

        alert("Course Purchased Successfully");

    } catch (error) {

        console.log(error);

        alert("Verification Failed");

    }

}

};

const paymentObject =
    new window.Razorpay(options);


paymentObject.on("payment.failed", function (response) {

    

    console.log(response.error);

});


paymentObject.open();





    } catch (error) {

        console.log(error);

    }

};




const loadRazorpayScript = () => {

    return new Promise((resolve) => {

        if (window.Razorpay) {
            resolve(true);
            return;
        }

        const script = document.createElement("script");

        script.src = "https://checkout.razorpay.com/v1/checkout.js";

        script.onload = () => resolve(true);

        script.onerror = () => resolve(false);

        document.body.appendChild(script);

    });

};
