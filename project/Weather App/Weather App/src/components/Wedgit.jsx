import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import snowImage from '../assets/snow.jpg';
import defaultImage from '../assets/default.png';
import './Wedgit.css';

export default function Wedgit({weatherData}) {
  const data = weatherData;
  const hasData = data && data.main && Array.isArray(data.weather) && data.weather.length > 0;

  if (!hasData) {
    return (
      <div className="wedgit-container">
        <Card className="Wedgit no-data" sx={{ maxWidth: 345 }}>
          <CardActionArea>
            <CardMedia component="img" height="140" image={defaultImage} alt="no data" />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                No data available
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Search for a city to get the weather information.
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      </div>
    );
  }

  // Extract useful fields safely
  const city = data.name || '';
  const tempRaw = data.main.temp;
  const temp = typeof tempRaw === 'number' ? Math.round(tempRaw) : tempRaw;
  const tempMin = typeof data.main.temp_min === 'number' ? Math.round(data.main.temp_min) : null;
  const tempMax = typeof data.main.temp_max === 'number' ? Math.round(data.main.temp_max) : null;
  const humidity = data.main.humidity;
  const weather = data.weather[0] || {};
  const description = weather.description || '';
  const main = weather.main || '';
  const icon = weather.icon;
  const iconUrl = icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : snowImage;

  return (
    <div className="wedgit-container">
      <Card className="Wedgit" sx={{ maxWidth: 345 }}>
        <CardActionArea>
          <CardMedia component="img" height="140" image={iconUrl} alt={description} />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {city || 'Current Location'}
            </Typography>
            <Typography variant="h4" component="div" className="temp">
              {temp !== undefined && temp !== null ? `${temp}°` : '--'}
            </Typography>
            <Typography variant="body1" color="text.secondary" className="desc">
              {description}
            </Typography>
            <div className="meta">
              {tempMin !== null && tempMax !== null && (
                <Typography variant="body2">Min: {tempMin}° / Max: {tempMax}°</Typography>
              )}
              {typeof humidity === 'number' && (
                <Typography variant="body2">Humidity: {humidity}%</Typography>
              )}
              {main && <Typography variant="body2">Condition: {main}</Typography>}
            </div>
          </CardContent>
        </CardActionArea>
      </Card>
    </div>
  );
}