import {
  Typography,
  Card,
  CardContent,
  capitalize,
  Link,
} from '@mui/material';

export default function DashboardLinkHeader({ category, workspaceDetails }) {
    return(
        <div style={{ display: 'flex', marginBottom: 16 }}>
              <Card padding={1} sx={{ mr: 2, width: '500px', backgroundColor: '#f7fafaff' }}>
                <CardContent align="left" padding={1}>
                  <Typography variant="p" component="div" sx={{ fontWeight: 600, color: 'gray' }}>
                    {capitalize(category)} 1
                  </Typography>
                  <Link href={workspaceDetails.url1} target="_blank" rel="noopener" underline="hover" sx={{ fontWeight: 'bold'  }}>
                    {workspaceDetails.name1}
                  </Link>
                </CardContent>
              </Card>
              <Card padding={1} sx={{ mr: 2, width: '500px', backgroundColor: '#f7fafaff' }}>
                <CardContent align="left">
                  <Typography variant="p" component="div" sx={{ fontWeight: 600, color: 'gray' }}>
                    {capitalize(category)} 2
                  </Typography>
                  <Link href={workspaceDetails.url2} target="_blank" rel="noopener" underline="hover" sx={{ fontWeight: 'bold'  }}>
                    <Typography variant="p" component="div" sx={{ fontWeight: 'bold' }}>
                    {workspaceDetails.name2}
                  </Typography>
                  </Link>
                </CardContent>
              </Card>
              </div>
    );
}