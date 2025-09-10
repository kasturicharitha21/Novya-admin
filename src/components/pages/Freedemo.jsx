
import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  InputAdornment,
  useMediaQuery,
  useTheme,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function FreeDemoAdmin() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  
  const [demoData, setDemoData] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      number: "9876543210",
      course: "Maths",
      time: "10:00 AM - 11:00 AM",
      message: "Interested in online demo",
      status: "Pending",
      reason: "",
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya@example.com",
      number: "9876501234",
      course: "Science",
      time: "2:00 PM - 3:00 PM",
      message: "Need weekend slot",
      status: "Pending",
      reason: "",
    },
  ]);

  const [history, setHistory] = useState([
    {
      id: 3,
      name: "Aman Verma",
      email: "aman@example.com",
      number: "9876598765",
      course: "English",
      time: "4:00 PM - 5:00 PM",
      message: "Want evening demo",
      status: "Completed",
      reason: "Demo delivered successfully",
    },
    {
      id: 4,
      name: "Sneha Gupta",
      email: "sneha@example.com",
      number: "9876123456",
      course: "Computers",
      time: "11:00 AM - 12:00 PM",
      message: "Laptop-based learning",
      status: "Rejected",
      reason: "Invalid email address",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [openReject, setOpenReject] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [currentReject, setCurrentReject] = useState(null);
  const [expanded, setExpanded] = useState(false);

  const analytics = {
    Completed: [...demoData, ...history].filter((d) => d.status === "Completed")
      .length,
    Pending: [...demoData, ...history].filter((d) => d.status === "Pending")
      .length,
    Rejected: [...demoData, ...history].filter((d) => d.status === "Rejected")
      .length,
  };

  const statusColors = {
    Completed: "success",
    Pending: "warning",
    Rejected: "error",
  };

  const handleApprove = (id) => {
    const approvedRequest = demoData.find((d) => d.id === id);
    approvedRequest.status = "Completed";
    approvedRequest.reason = "Demo approved and scheduled";
    setHistory([...history, approvedRequest]);
    setDemoData(demoData.filter((d) => d.id !== id));
  };

  const handleRejectClick = (request) => {
    setCurrentReject(request);
    setOpenReject(true);
  };

  const handleRejectConfirm = () => {
    if (currentReject) {
      const rejectedRequest = { ...currentReject };
      rejectedRequest.status = "Rejected";
      rejectedRequest.reason = rejectReason || "No reason provided";
      setHistory([...history, rejectedRequest]);
      setDemoData(demoData.filter((d) => d.id !== currentReject.id));
    }
    setRejectReason("");
    setCurrentReject(null);
    setOpenReject(false);
  };

  const filterData = (data) => {
    return data.filter((row) => {
      const matchesSearch =
        row.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.course.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "All" || row.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  };

  // Mobile-friendly request card
  const RequestCard = ({ request, isHistory = false }) => (
    <Card sx={{ mb: 2, p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
        <Typography variant="h6">{request.name}</Typography>
        {isHistory && (
          <Chip
            label={request.status}
            color={statusColors[request.status]}
            size="small"
          />
        )}
      </Box>
      
      <Typography variant="body2" color="textSecondary" gutterBottom>
        {request.email}
      </Typography>
      <Typography variant="body2" color="textSecondary" gutterBottom>
        {request.number}
      </Typography>
      <Typography variant="body2" gutterBottom>
        <strong>Course:</strong> {request.course}
      </Typography>
      <Typography variant="body2" gutterBottom>
        <strong>Time:</strong> {request.time}
      </Typography>
      <Typography variant="body2" gutterBottom>
        <strong>Message:</strong> {request.message}
      </Typography>
      
      {isHistory && (
        <Typography variant="body2" gutterBottom>
          <strong>Reason:</strong> {request.reason}
        </Typography>
      )}
      
      {!isHistory && (
        <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={() => handleApprove(request.id)}
          >
            Approve
          </Button>
          <Button
            variant="contained"
            color="error"
            size="small"
            onClick={() => handleRejectClick(request)}
          >
            Reject
          </Button>
        </Box>
      )}
    </Card>
  );

  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 3 }, background: "#f4f6f9", minHeight: "100vh" }}>
      <Typography
        variant={isMobile ? "h5" : "h4"}
        sx={{
          mb: 3,
          fontWeight: "bold",
          color: "#2c3e50",
          textAlign: "center",
        }}
      >
        Free Demo Admin Portal
      </Typography>

      {/* Analytics */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {Object.keys(analytics).map((status) => (
          <Grid item xs={4} key={status}>
            <Card
              sx={{
                textAlign: "center",
                p: 1,
                boxShadow: 2,
                borderRadius: 2,
                background: "#fff",
              }}
            >
              <Typography variant={isMobile ? "body2" : "h6"} sx={{ fontWeight: "bold" }}>
                {status}
              </Typography>
              <Typography
                variant={isMobile ? "h5" : "h4"}
                sx={{ fontWeight: "bold", color: "#e74c3c" }}
              >
                {analytics[status]}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Search + Filter */}
      <Card
        sx={{
          p: 2,
          mb: 3,
          boxShadow: 2,
          borderRadius: 2,
          background: "#fff",
        }}
      >
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size={isMobile ? "small" : "medium"}
              label="Search by name, email, or course"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size={isMobile ? "small" : "medium"}>
              <InputLabel>Status Filter</InputLabel>
              <Select
                value={statusFilter}
                label="Status Filter"
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
                <MenuItem value="Rejected">Rejected</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Card>

      {/* Pending Requests */}
      <Card sx={{ boxShadow: 3, borderRadius: 2, mb: 4 }}>
        <CardContent>
          <Typography
            variant={isMobile ? "h6" : "h5"}
            sx={{ mb: 2, fontWeight: "bold", color: "#34495e" }}
          >
            New Demo Requests
          </Typography>
          
          {isMobile ? (
            <Box>
              {filterData(demoData).map((row) => (
                <RequestCard key={row.id} request={row} />
              ))}
              {filterData(demoData).length === 0 && (
                <Typography variant="body2" sx={{ textAlign: 'center', py: 3, color: 'text.secondary' }}>
                  No pending demo requests
                </Typography>
              )}
            </Box>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead sx={{ background: "#2c3e50" }}>
                  <TableRow>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Name
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Email
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Number
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Course
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Time
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Message
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Action
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filterData(demoData).map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>{row.email}</TableCell>
                      <TableCell>{row.number}</TableCell>
                      <TableCell>{row.course}</TableCell>
                      <TableCell>{row.time}</TableCell>
                      <TableCell>{row.message}</TableCell>
                      <TableCell>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "flex-start",
                            gap: 1,
                          }}
                        >
                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            onClick={() => handleApprove(row.id)}
                          >
                            Approve
                          </Button>
                          <Button
                            variant="contained"
                            color="error"
                            size="small"
                            onClick={() => handleRejectClick(row)}
                          >
                            Reject
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filterData(demoData).length === 0 && (
                    <TableRow>
                      <TableCell colSpan={7} sx={{ textAlign: 'center', py: 3, color: 'text.secondary' }}>
                        No pending demo requests
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* History */}
      <Card sx={{ boxShadow: 3, borderRadius: 2 }}>
        <CardContent>
          <Typography
            variant={isMobile ? "h6" : "h5"}
            sx={{ mb: 2, fontWeight: "bold", color: "#34495e" }}
          >
            Demo Request History
          </Typography>
          
          {isMobile ? (
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography>View History ({filterData(history).length})</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box>
                  {filterData(history).map((row) => (
                    <RequestCard key={row.id} request={row} isHistory={true} />
                  ))}
                  {filterData(history).length === 0 && (
                    <Typography variant="body2" sx={{ textAlign: 'center', py: 3, color: 'text.secondary' }}>
                      No history available
                    </Typography>
                  )}
                </Box>
              </AccordionDetails>
            </Accordion>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead sx={{ background: "#2c3e50" }}>
                  <TableRow>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Name
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Email
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Number
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Course
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Time
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Message
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Status
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Reason
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filterData(history).map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>{row.email}</TableCell>
                      <TableCell>{row.number}</TableCell>
                      <TableCell>{row.course}</TableCell>
                      <TableCell>{row.time}</TableCell>
                      <TableCell>{row.message}</TableCell>
                      <TableCell>
                        <Chip
                          label={row.status}
                          color={statusColors[row.status]}
                          sx={{ fontWeight: "bold" }}
                        />
                      </TableCell>
                      <TableCell>{row.reason}</TableCell>
                    </TableRow>
                  ))}
                  {filterData(history).length === 0 && (
                    <TableRow>
                      <TableCell colSpan={8} sx={{ textAlign: 'center', py: 3, color: 'text.secondary' }}>
                        No history available
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* Reject Dialog */}
      <Dialog open={openReject} onClose={() => setOpenReject(false)} fullScreen={isMobile}>
        <DialogTitle>Reject Demo Request</DialogTitle>
        <DialogContent>
          <TextField
            label="Reason for Rejection"
            fullWidth
            multiline
            rows={isMobile ? 3 : 2}
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenReject(false)}>Cancel</Button>
          <Button color="error" onClick={handleRejectConfirm}>
            Reject
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}