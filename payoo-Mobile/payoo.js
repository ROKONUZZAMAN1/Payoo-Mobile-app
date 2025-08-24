//login button
document.getElementById('btn-click').addEventListener('click', function (e) {
    e.preventDefault()
    const mobileNumber = 12345678910
    const pinNumber = 1234
    const numberValue = document.getElementById('mobile').value
    const numberValueConverted = parseInt(numberValue)
    const pinValue = document.getElementById('pin').value
    const pinValueConverted = parseInt(pinValue)
    // console.log(pinValueConverted)

    if (mobileNumber === numberValueConverted && pinNumber === pinValueConverted) {
        // console.log('you are right')
        window.location.href = './Home.html'

    } else {
        // console.log('failed')
        alert('Inputs are INVALID')
    }
})