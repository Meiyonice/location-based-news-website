export async function fetchWeather(
  lat,
  lon
) {
  try {
    const response =
      await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`
      )

    const data =
      await response.json()

    return {
      temperature:
        data.current_weather
          ?.temperature,

      windspeed:
        data.current_weather
          ?.windspeed,

      weathercode:
        data.current_weather
          ?.weathercode,

      localtime:
        data.current_weather
          ?.time,

      humidity:
        data.hourly
          ?.relativehumidity_2m?.[0],
    }
  } catch (error) {
    console.error(
      'Weather API Error:',
      error
    )

    return null
  }
}