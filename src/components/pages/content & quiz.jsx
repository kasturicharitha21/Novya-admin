import React, { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  Col,
  Form,
  InputGroup,
  Row,
  Table,
  Badge,
  Modal,
  Alert,
  ProgressBar,
  Navbar,
  Nav,
  Container,
  Accordion,
} from "react-bootstrap";

/**
 * THEME: Updated color scheme
 */
const THEME = {
  primary: "#2D5D7B",
  primaryLight: "rgba(45, 93, 123, 0.1)",
  secondary: "#79B3D7",
  accent: "#A62D69",
  accentLight: "rgba(166, 45, 105, 0.1)",
  light: "#F4F8FB",
  dark: "#222831",
  success: "#3CB371",
  warning: "#FFC107",
  danger: "#DC3545",
  info: "#4DD0E1",
  muted: "#B0BEC5",
  white: "#FFFFFF",
  borderColor: "rgba(0, 0, 0, 0.1)",
};

const STORAGE_KEYS = {
  contents: "cq_contents_v1",
  quizzes: "cq_quizzes_v1",
  analytics: "cq_analytics_v1", // { views: {contentId: n}, completions: {quizId: n} }
  settings: "cq_settings_v1",   // { mcqThreshold: number }
};

const fmtDate = (d) => (d ? new Date(d).toLocaleString() : "—");
const nowISO = () => new Date().toISOString().slice(0, 16); // yyyy-mm-ddThh:mm

export default function ContentQuiz() {
  // -------------------- STATE --------------------
  const [contents, setContents] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [analytics, setAnalytics] = useState({ views: {}, completions: {} });
  const [settings, setSettings] = useState({ mcqThreshold: 60 });
  const [expandedContent, setExpandedContent] = useState(null);
  const [navExpanded, setNavExpanded] = useState(false);

  // Upload form
  const [contentForm, setContentForm] = useState({
    id: null,
    title: "",
    description: "",
    file: null,
    fileName: "",
    fileType: "",
    releaseFrom: "",
    releaseTo: "",
  });
  const [showContentModal, setShowContentModal] = useState(false);

  // Quiz form
  const [quizForm, setQuizForm] = useState({
    id: null,
    title: "",
    linkedContentId: "",
    questions: [], // [{id,type:'mcq'|'desc',text,options:[],answerKey,points}]
  });
  const [showQuizModal, setShowQuizModal] = useState(false);

  // Take quiz
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizScore, setQuizScore] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Alerts
  const [toast, setToast] = useState({ type: "", msg: "" });

  // -------------------- EFFECTS: Load/Save --------------------
  useEffect(() => {
    try {
      const c = JSON.parse(localStorage.getItem(STORAGE_KEYS.contents) || "[]");
      const q = JSON.parse(localStorage.getItem(STORAGE_KEYS.quizzes) || "[]");
      const a = JSON.parse(
        localStorage.getItem(STORAGE_KEYS.analytics) ||
          JSON.stringify({ views: {}, completions: {} })
      );
      const s = JSON.parse(
        localStorage.getItem(STORAGE_KEYS.settings) ||
          JSON.stringify({ mcqThreshold: 60 })
      );
      setContents(c);
      setQuizzes(q);
      setAnalytics(a);
      setSettings(s);
    } catch {
      // ignore parse errors
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.contents, JSON.stringify(contents));
  }, [contents]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.quizzes, JSON.stringify(quizzes));
  }, [quizzes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.analytics, JSON.stringify(analytics));
  }, [analytics]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  // -------------------- HELPERS --------------------
  const isContentVisible = (c) => {
    const now = new Date();
    const from = c.releaseFrom ? new Date(c.releaseFrom) : null;
    const to = c.releaseTo ? new Date(c.releaseTo) : null;
    if (from && now < from) return false;
    if (to && now > to) return false;
    return true;
  };

  const visibleContents = useMemo(
    () => contents.filter((c) => isContentVisible(c)),
    [contents]
  );

  const bumpView = (contentId) => {
    setAnalytics((prev) => ({
      ...prev,
      views: { ...prev.views, [contentId]: (prev.views?.[contentId] || 0) + 1 },
    }));
  };

  const bumpCompletion = (quizId) => {
    setAnalytics((prev) => ({
      ...prev,
      completions: {
        ...prev.completions,
        [quizId]: (prev.completions?.[quizId] || 0) + 1,
      },
    }));
  };

  // -------------------- CONTENT CRUD --------------------
  const resetContentForm = () =>
    setContentForm({
      id: null,
      title: "",
      description: "",
      file: null,
      fileName: "",
      fileType: "",
      releaseFrom: "",
      releaseTo: "",
    });

  const onPickFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const okTypes = [
      "video/mp4",
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
    ];
    if (!okTypes.includes(f.type)) {
      setToast({
        type: "danger",
        msg: "Only MP4, PDF, and DOC/DOCX are allowed.",
      });
      return;
    }
    setContentForm((s) => ({
      ...s,
      file: f,
      fileName: f.name,
      fileType: f.type,
    }));
  };

  const saveContent = () => {
    if (!contentForm.title.trim()) {
      setToast({ type: "warning", msg: "Please enter a content title." });
      return;
    }
    if (!contentForm.file && !contentForm.fileName) {
      setToast({ type: "warning", msg: "Please attach a file." });
      return;
    }

    // NOTE: We store file metadata only (not the actual Blob) to keep it simple
    const payload = {
      id: contentForm.id || `C${Date.now()}`,
      title: contentForm.title.trim(),
      description: contentForm.description.trim(),
      fileName: contentForm.fileName,
      fileType: contentForm.fileType,
      // Scheduling
      releaseFrom: contentForm.releaseFrom || "",
      releaseTo: contentForm.releaseTo || "",
      updatedAt: new Date().toISOString(),
    };

    setContents((prev) => {
      const exists = prev.some((p) => p.id === payload.id);
      return exists
        ? prev.map((p) => (p.id === payload.id ? payload : p))
        : [payload, ...prev];
    });

    setShowContentModal(false);
    resetContentForm();
    setToast({ type: "success", msg: "Content saved." });
  };

  const editContent = (c) => {
    setContentForm({
      id: c.id,
      title: c.title,
      description: c.description,
      file: null,
      fileName: c.fileName,
      fileType: c.fileType,
      releaseFrom: c.releaseFrom || "",
      releaseTo: c.releaseTo || "",
    });
    setShowContentModal(true);
  };

  const removeContent = (id) => {
    setContents((prev) => prev.filter((c) => c.id !== id));
  };

  // -------------------- QUIZ CRUD --------------------
  const resetQuizForm = () =>
    setQuizForm({
      id: null,
      title: "",
      linkedContentId: "",
      questions: [],
    });

  const addQuestion = (type = "mcq") => {
    setQuizForm((qf) => ({
      ...qf,
      questions: [
        ...qf.questions,
        {
          id: `Q${Date.now()}${Math.floor(Math.random() * 999)}`,
          type, // 'mcq' or 'desc'
          text: "",
          options: type === "mcq" ? ["", "", "", ""] : [],
          answerKey: type === "mcq" ? 0 : "", // index for mcq, string for desc
          points: 10,
        },
      ],
    }));
  };

  const updateQuestion = (qid, patch) => {
    setQuizForm((qf) => ({
      ...qf,
      questions: qf.questions.map((q) =>
        q.id === qid ? { ...q, ...patch } : q
      ),
    }));
  };

  const saveQuiz = () => {
    if (!quizForm.title.trim()) {
      setToast({ type: "warning", msg: "Please enter a quiz title." });
      return;
    }
    if (!quizForm.linkedContentId) {
      setToast({ type: "warning", msg: "Link a content to this quiz." });
      return;
    }
    if (quizForm.questions.length === 0) {
      setToast({ type: "warning", msg: "Add at least one question." });
      return;
    }

    const payload = {
      id: quizForm.id || `Z${Date.now()}`,
      title: quizForm.title.trim(),
      linkedContentId: quizForm.linkedContentId,
      questions: quizForm.questions,
      updatedAt: new Date().toISOString(),
    };

    setQuizzes((prev) => {
      const exists = prev.some((p) => p.id === payload.id);
      return exists
        ? prev.map((p) => (p.id === payload.id ? payload : p))
        : [payload, ...prev];
    });

    setShowQuizModal(false);
    resetQuizForm();
    setToast({ type: "success", msg: "Quiz saved." });
  };

  const editQuiz = (z) => {
    setQuizForm({
      id: z.id,
      title: z.title,
      linkedContentId: z.linkedContentId,
      questions: JSON.parse(JSON.stringify(z.questions)),
    });
    setShowQuizModal(true);
  };

  const removeQuiz = (id) => {
    setQuizzes((prev) => prev.filter((q) => q.id !== id));
  };

  // -------------------- QUIZ TAKING --------------------
  const openQuiz = (z) => {
    setActiveQuiz(z);
    setQuizAnswers({});
    setQuizScore(null);
    setQuizSubmitted(false);
  };

  const submitQuiz = () => {
    if (!activeQuiz) return;

    let total = 0;
    let score = 0;

    activeQuiz.questions.forEach((q) => {
      const pts = Number(q.points || 0);
      total += pts;

      if (q.type === "mcq") {
        const userAns = quizAnswers[q.id];
        if (String(userAns) === String(q.answerKey)) {
          score += pts;
        }
      }
      // Descriptive is not auto-graded here (could be manual later)
    });

    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    setQuizScore({ score, total, percentage });
    setQuizSubmitted(true);

    if (percentage >= Number(settings.mcqThreshold || 0)) {
      bumpCompletion(activeQuiz.id);
    }
  };

  // -------------------- RENDER --------------------
  return (
    <div
      style={{
        padding: 16,
        background: THEME.white,
        color: THEME.dark,
        minHeight: "100vh",
      }}
    >
      {/* Mobile Navigation */}
      <Navbar 
        expand="lg" 
        style={{ 
          background: THEME.primary, 
          marginBottom: 16,
          borderRadius: 8
        }}
        expanded={navExpanded}
      >
        <Container fluid>
          <Navbar.Brand style={{ color: THEME.white, fontWeight: "bold" }}>
            ContentQuiz
          </Navbar.Brand>
          <Navbar.Toggle 
            aria-controls="basic-navbar-nav" 
            style={{ borderColor: THEME.white }}
            onClick={() => setNavExpanded(!navExpanded)}
          >
            <span style={{ color: THEME.white }}>☰</span>
          </Navbar.Toggle>
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link 
                style={{ color: THEME.white }}
                onClick={() => {
                  resetContentForm();
                  setShowContentModal(true);
                  setNavExpanded(false);
                }}
              >
                New Content
              </Nav.Link>
              <Nav.Link 
                style={{ color: THEME.white }}
                onClick={() => {
                  resetQuizForm();
                  setShowQuizModal(true);
                  setNavExpanded(false);
                }}
              >
                New Quiz
              </Nav.Link>
              <Nav.Link 
                style={{ color: THEME.white }}
                onClick={() => {
                  document.getElementById("analytics-section").scrollIntoView({ behavior: "smooth" });
                  setNavExpanded(false);
                }}
              >
                Analytics
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Header */}
      <Card
        style={{
          borderColor: THEME.borderColor,
          marginBottom: 16,
          background: THEME.primaryLight,
        }}
      >
        <Card.Body>
          <Row className="align-items-center">
            <Col xs={12} md={8}>
              <h3 style={{ margin: 0, color: THEME.primary }}>
                Content & Quiz Management
              </h3>
              <div className="text-muted">
                Upload lessons, schedule visibility, build quizzes, and track
                performance.
              </div>
            </Col>
            <Col xs={12} md={4} className="mt-2 mt-md-0">
              
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <Row>
        {/* CONTENTS */}
        <Col lg={6}>
          <Card style={{ borderColor: THEME.borderColor, marginBottom: 16 }}>
            <Card.Header
              style={{ background: THEME.primaryLight, borderColor: THEME.borderColor }}
            >
              <Row className="align-items-center">
                <Col>
                  <strong style={{ color: THEME.primary }}>Lesson Contents</strong>
                </Col>
                <Col xs="auto">
                  <Button
                    size="sm"
                    style={{ background: THEME.primary, borderColor: THEME.primary }}
                    onClick={() => {
                      resetContentForm();
                      setShowContentModal(true);
                    }}
                  >
                    + New Content
                  </Button>
                </Col>
              </Row>
            </Card.Header>
            <Card.Body>
              {/* Desktop Table View */}
              <div className="d-none d-md-block">
                <Table hover responsive>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>File</th>
                      <th>Visible</th>
                      <th>Release Window</th>
                      <th>Views</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {contents.length === 0 && (
                      <tr>
                        <td colSpan={6} className="text-center text-muted">
                          No content yet. Click <em>New Content</em> to add.
                        </td>
                      </tr>
                    )}
                    {contents.map((c) => {
                      const visible = isContentVisible(c);
                      const viewCount = analytics.views?.[c.id] || 0;
                      const kind =
                        c.fileType === "video/mp4"
                          ? "Video"
                          : c.fileType?.includes("pdf")
                          ? "PDF"
                          : "Doc";
                      return (
                        <tr key={c.id}>
                          <td className="align-middle">
                            <div className="fw-semibold">{c.title}</div>
                            <div className="text-muted small">
                              {c.description || "—"}
                            </div>
                          </td>
                          <td className="align-middle">
                            <Badge bg="info" text="dark">
                              {kind}
                            </Badge>{" "}
                            <div className="small text-muted">{c.fileName}</div>
                          </td>
                          <td className="align-middle">
                            {visible ? (
                              <Badge bg="success">Yes</Badge>
                            ) : (
                              <Badge bg="secondary">No</Badge>
                            )}
                          </td>
                          <td className="align-middle">
                            <div className="small">
                              {fmtDate(c.releaseFrom)} → {fmtDate(c.releaseTo)}
                            </div>
                          </td>
                          <td className="align-middle">{viewCount}</td>
                          <td className="align-middle text-end">
                            <div className="d-flex gap-2 justify-content-end">
                              <Button
                                size="sm"
                                variant="outline-primary"
                                onClick={() => editContent(c)}
                              >
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline-danger"
                                onClick={() => removeContent(c.id)}
                              >
                                Delete
                              </Button>
                              {isContentVisible(c) && (
                                <Button
                                  size="sm"
                                  style={{
                                    background: THEME.secondary,
                                    borderColor: THEME.secondary,
                                    color: THEME.dark,
                                  }}
                                  onClick={() => bumpView(c.id)}
                                  title="Simulate a view"
                                >
                                  + View
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              </div>

              {/* Mobile Card View */}
              <div className="d-md-none">
                {contents.length === 0 && (
                  <div className="text-center text-muted p-3">
                    No content yet. Click <em>New Content</em> to add.
                  </div>
                )}
                <Accordion activeKey={expandedContent} onSelect={(key) => setExpandedContent(key)}>
                  {contents.map((c, index) => {
                    const visible = isContentVisible(c);
                    const viewCount = analytics.views?.[c.id] || 0;
                    const kind =
                      c.fileType === "video/mp4"
                        ? "Video"
                        : c.fileType?.includes("pdf")
                        ? "PDF"
                        : "Doc";
                    
                    return (
                      <Accordion.Item key={c.id} eventKey={index.toString()}>
                        <Accordion.Header>
                          <div className="d-flex flex-column">
                            <div className="fw-semibold">{c.title}</div>
                            <div className="d-flex gap-2 mt-1">
                              <Badge bg={visible ? "success" : "secondary"}>
                                {visible ? "Visible" : "Hidden"}
                              </Badge>
                              <Badge bg="info" text="dark">{kind}</Badge>
                              <Badge bg="light" text="dark">{viewCount} views</Badge>
                            </div>
                          </div>
                        </Accordion.Header>
                        <Accordion.Body>
                          <div className="mb-2">
                            <strong>Description:</strong> {c.description || "—"}
                          </div>
                          <div className="mb-2">
                            <strong>File:</strong> {c.fileName}
                          </div>
                          <div className="mb-2">
                            <strong>Release Window:</strong> {fmtDate(c.releaseFrom)} → {fmtDate(c.releaseTo)}
                          </div>
                          <div className="d-flex gap-2 mt-3">
                            <Button
                              size="sm"
                              variant="outline-primary"
                              onClick={() => editContent(c)}
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline-danger"
                              onClick={() => removeContent(c.id)}
                            >
                              Delete
                            </Button>
                            {isContentVisible(c) && (
                              <Button
                                size="sm"
                                style={{
                                  background: THEME.secondary,
                                  borderColor: THEME.secondary,
                                  color: THEME.dark,
                                }}
                                onClick={() => bumpView(c.id)}
                                title="Simulate a view"
                              >
                                + View
                              </Button>
                            )}
                          </div>
                        </Accordion.Body>
                      </Accordion.Item>
                    );
                  })}
                </Accordion>
              </div>

              <div className="small text-muted mt-2">
                Visible now: {visibleContents.length} / {contents.length}
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* QUIZZES */}
        <Col lg={6}>
          <Card style={{ borderColor: THEME.borderColor, marginBottom: 16 }}>
            <Card.Header
              style={{ background: THEME.accentLight, borderColor: THEME.borderColor }}
            >
              <Row className="align-items-center">
                <Col>
                  <strong style={{ color: THEME.accent }}>Quizzes</strong>
                </Col>
                <Col xs="auto">
                  <Button
                    size="sm"
                    style={{ background: THEME.accent, borderColor: THEME.accent }}
                    onClick={() => {
                      resetQuizForm();
                      setShowQuizModal(true);
                    }}
                  >
                    + New Quiz
                  </Button>
                </Col>
              </Row>
            </Card.Header>
            <Card.Body>
              {/* Desktop Table View */}
              <div className="d-none d-md-block">
                <Table hover responsive>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Linked Content</th>
                      <th>Questions</th>
                      <th>Completions</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {quizzes.length === 0 && (
                      <tr>
                        <td colSpan={5} className="text-center text-muted">
                          No quizzes yet. Click <em>New Quiz</em> to add.
                        </td>
                      </tr>
                    )}
                    {quizzes.map((z) => {
                      const comp = analytics.completions?.[z.id] || 0;
                      const linked = contents.find(
                        (c) => c.id === z.linkedContentId
                      );
                      return (
                        <tr key={z.id}>
                          <td className="align-middle">
                            <div className="fw-semibold">{z.title}</div>
                            <div className="small text-muted">
                              Updated: {fmtDate(z.updatedAt)}
                            </div>
                          </td>
                          <td className="align-middle">
                            {linked ? (
                              <>
                                <div>{linked.title}</div>
                                <div className="small text-muted">
                                  {isContentVisible(linked) ? (
                                    <Badge bg="success">Visible</Badge>
                                  ) : (
                                    <Badge bg="secondary">Hidden</Badge>
                                  )}
                                </div>
                              </>
                            ) : (
                              <span className="text-muted">—</span>
                            )}
                          </td>
                          <td className="align-middle">{z.questions.length}</td>
                          <td className="align-middle">{comp}</td>
                          <td className="align-middle text-end">
                            <div className="d-flex gap-2 justify-content-end">
                              <Button
                                size="sm"
                                variant="outline-accent"
                                onClick={() => editQuiz(z)}
                              >
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline-danger"
                                onClick={() => removeQuiz(z.id)}
                              >
                                Delete
                              </Button>
                              {linked && isContentVisible(linked) && (
                                <Button
                                  size="sm"
                                  style={{
                                    background: THEME.secondary,
                                    borderColor: THEME.secondary,
                                    color: THEME.dark,
                                  }}
                                  onClick={() => openQuiz(z)}
                                >
                                  Take Quiz
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              </div>

              {/* Mobile Card View */}
              <div className="d-md-none">
                {quizzes.length === 0 && (
                  <div className="text-center text-muted p-3">
                    No quizzes yet. Click <em>New Quiz</em> to add.
                  </div>
                )}
                {quizzes.map((z) => {
                  const comp = analytics.completions?.[z.id] || 0;
                  const linked = contents.find(
                    (c) => c.id === z.linkedContentId
                  );
                  
                  return (
                    <Card key={z.id} className="mb-2">
                      <Card.Body>
                        <div className="fw-semibold">{z.title}</div>
                        <div className="d-flex gap-2 mt-2 mb-2">
                          <Badge bg="light" text="dark">{z.questions.length} questions</Badge>
                          <Badge bg="light" text="dark">{comp} completions</Badge>
                          {linked && (
                            <Badge bg={isContentVisible(linked) ? "success" : "secondary"}>
                              {isContentVisible(linked) ? "Available" : "Hidden"}
                            </Badge>
                          )}
                        </div>
                        {linked && (
                          <div className="mb-2">
                            <strong>Linked to:</strong> {linked.title}
                          </div>
                        )}
                        <div className="d-flex gap-2 flex-wrap">
                          <Button
                            size="sm"
                            variant="outline-accent"
                            onClick={() => editQuiz(z)}
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline-danger"
                            onClick={() => removeQuiz(z.id)}
                          >
                            Delete
                          </Button>
                          {linked && isContentVisible(linked) && (
                            <Button
                              size="sm"
                              style={{
                                background: THEME.secondary,
                                borderColor: THEME.secondary,
                                color: THEME.dark,
                              }}
                              onClick={() => openQuiz(z)}
                            >
                              Take Quiz
                            </Button>
                          )}
                        </div>
                      </Card.Body>
                    </Card>
                  );
                })}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* BASIC ANALYTICS */}
      <Card id="analytics-section" style={{ borderColor: THEME.borderColor }}>
        <Card.Header style={{ background: THEME.primaryLight }}>
          <strong style={{ color: THEME.primary }}>Basic Analytics</strong>
        </Card.Header>
        <Card.Body>
          <Row className="gy-3">
            <Col xs={12} sm={6} md={4}>
              <Card>
                <Card.Body className="text-center">
                  <div className="fw-semibold">Total Contents</div>
                  <h3 className="mb-1">{contents.length}</h3>
                  <div className="text-muted small">
                    Visible now: {visibleContents.length}
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} sm={6} md={4}>
              <Card>
                <Card.Body className="text-center">
                  <div className="fw-semibold">Total Quizzes</div>
                  <h3 className="mb-1">{quizzes.length}</h3>
                  <div className="text-muted small">
                    With linked content:{" "}
                    {
                      quizzes.filter((q) =>
                        contents.some((c) => c.id === q.linkedContentId)
                      ).length
                    }
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} sm={6} md={4}>
              <Card>
                <Card.Body className="text-center">
                  <div className="fw-semibold">Completions (All)</div>
                  <h3 className="mb-1">
                    {Object.values(analytics.completions || {}).reduce(
                      (a, b) => a + b,
                      0
                    )}
                  </h3>
                  <div className="text-muted small">Across all quizzes</div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* TOAST / ALERT */}
      {toast.msg && (
        <Alert
          variant={toast.type || "info"}
          className="mt-3"
          onClose={() => setToast({ type: "", msg: "" })}
          dismissible
        >
          {toast.msg}
        </Alert>
      )}

      {/* MODALS */}
      <Modal
        show={showContentModal}
        onHide={() => setShowContentModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>{contentForm.id ? "Edit" : "New"} Content</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Title *</Form.Label>
              <Form.Control
                value={contentForm.title}
                onChange={(e) =>
                  setContentForm((s) => ({ ...s, title: e.target.value }))
                }
                placeholder="e.g., Algebra: Linear Equations"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={contentForm.description}
                onChange={(e) =>
                  setContentForm((s) => ({
                    ...s,
                    description: e.target.value,
                  }))
                }
                placeholder="Short summary or learning outcomes"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Attach File (MP4, PDF, DOC/DOCX) *</Form.Label>
              <Form.Control
                type="file"
                accept=".mp4,.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,video/mp4"
                onChange={onPickFile}
              />
              {contentForm.fileName && (
                <div className="small mt-1">
                  Selected: <strong>{contentForm.fileName}</strong>
                </div>
              )}
              <div className="small text-muted mt-1">
                Files are stored as metadata for this demo.
              </div>
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Set</Form.Label>
                  <Form.Control
                    type="datetime-local"
                    value={contentForm.releaseFrom}
                    onChange={(e) =>
                      setContentForm((s) => ({
                        ...s,
                        releaseFrom: e.target.value,
                      }))
                    }
                    min={nowISO()}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Delivery</Form.Label>
                  <Form.Control
                    type="datetime-local"
                    value={contentForm.releaseTo}
                    onChange={(e) =>
                      setContentForm((s) => ({
                        ...s,
                        releaseTo: e.target.value,
                      }))
                    }
                    min={contentForm.releaseFrom || nowISO()}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={() => setShowContentModal(false)}>
            Cancel
          </Button>
          <Button
            style={{ background: THEME.primary, borderColor: THEME.primary }}
            onClick={saveContent}
          >
            Save
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showQuizModal} onHide={() => setShowQuizModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{quizForm.id ? "Edit" : "New"} Quiz</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-3">
              <Col md={7}>
                <Form.Group>
                  <Form.Label>Quiz Title *</Form.Label>
                  <Form.Control
                    value={quizForm.title}
                    onChange={(e) =>
                      setQuizForm((s) => ({ ...s, title: e.target.value }))
                    }
                    placeholder="e.g., Algebra Quiz 1"
                  />
                </Form.Group>
              </Col>
              <Col md={5}>
                <Form.Group>
                  <Form.Label>Linked Content *</Form.Label>
                  <Form.Select
                    value={quizForm.linkedContentId}
                    onChange={(e) =>
                      setQuizForm((s) => ({
                        ...s,
                        linkedContentId: e.target.value,
                      }))
                    }
                  >
                    <option value="">Select content</option>
                    {contents.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex gap-2 mb-2">
              <Button
                variant="outline-primary"
                onClick={() => addQuestion("mcq")}
              >
                + MCQ
              </Button>
              <Button
                variant="outline-accent"
                onClick={() => addQuestion("desc")}
              >
                + Descriptive
              </Button>
            </div>

            {quizForm.questions.length === 0 && (
              <Alert variant="light" className="border">
                No questions yet. Add MCQ or Descriptive.
              </Alert>
            )}

            {quizForm.questions.map((q, idx) => (
              <Card key={q.id} className="mb-2">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <Badge bg={q.type === "mcq" ? "primary" : "accent"}>
                      {q.type.toUpperCase()}
                    </Badge>
                    <div className="d-flex align-items-center gap-2">
                      <span className="small text-muted">Points:</span>
                      <Form.Control
                        type="number"
                        style={{ width: 90 }}
                        value={q.points}
                        min={1}
                        onChange={(e) =>
                          updateQuestion(q.id, { points: Number(e.target.value) })
                        }
                      />
                    </div>
                  </div>

                  <Form.Group className="mt-2">
                    <Form.Label>Q{idx + 1}. Question</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={2}
                      value={q.text}
                      onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
                      placeholder="Type the question here"
                    />
                  </Form.Group>

                  {q.type === "mcq" ? (
                    <>
                      <Row className="mt-2">
                        {q.options.map((opt, i) => (
                          <Col md={6} key={i} className="mb-2">
                            <InputGroup>
                              <InputGroup.Text>{String.fromCharCode(65 + i)}</InputGroup.Text>
                              <Form.Control
                                value={opt}
                                onChange={(e) => {
                                  const newOpts = [...q.options];
                                  newOpts[i] = e.target.value;
                                  updateQuestion(q.id, { options: newOpts });
                                }}
                                placeholder={`Option ${i + 1}`}
                              />
                            </InputGroup>
                          </Col>
                        ))}
                      </Row>
                      <Form.Group className="mt-2">
                        <Form.Label>Answer Key</Form.Label>
                        <Form.Select
                          value={q.answerKey}
                          onChange={(e) =>
                            updateQuestion(q.id, { answerKey: Number(e.target.value) })
                          }
                        >
                          {q.options.map((_, i) => (
                            <option key={i} value={i}>
                              {String.fromCharCode(65 + i)}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </>
                  ) : (
                    <Alert variant="light" className="mt-2 border">
                      Descriptive answers require manual evaluation (not auto-graded here).
                    </Alert>
                  )}

                  <div className="text-end mt-2">
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() =>
                        setQuizForm((s) => ({
                          ...s,
                          questions: s.questions.filter((x) => x.id !== q.id),
                        }))
                      }
                    >
                      Remove
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={() => setShowQuizModal(false)}>
            Cancel
          </Button>
          <Button
            style={{ background: THEME.accent, borderColor: THEME.accent }}
            onClick={saveQuiz}
          >
            Save Quiz
          </Button>
        </Modal.Footer>
      </Modal>

      {/* TAKE QUIZ */}
      <Modal show={!!activeQuiz} onHide={() => setActiveQuiz(null)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Take Quiz: {activeQuiz?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: "60vh", overflowY: "auto" }}>
          {activeQuiz && (
            <>
              {activeQuiz.questions.map((q, i) => (
                <Card key={q.id} className="mb-2">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-center">
                      <Badge bg={q.type === "mcq" ? "primary" : "accent"}>
                        {q.type.toUpperCase()}
                      </Badge>
                      <Badge bg="secondary">{q.points} pts</Badge>
                    </div>
                    <div className="mt-2 fw-semibold">Q{i + 1}. {q.text}</div>

                    {q.type === "mcq" ? (
                      <Row className="mt-2">
                        {q.options.map((opt, idx) => (
                          <Col md={6} key={idx} className="mb-2">
                            <Form.Check
                              type="radio"
                              name={q.id}
                              id={`${q.id}_${idx}`}
                              label={`${String.fromCharCode(65 + idx)}. ${opt}`}
                              checked={String(quizAnswers[q.id] ?? "") === String(idx)}
                              onChange={() =>
                                setQuizAnswers((a) => ({ ...a, [q.id]: idx }))
                              }
                            />
                          </Col>
                        ))}
                      </Row>
                    ) : (
                      <Form.Group className="mt-2">
                        <Form.Label>Your Answer</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={3}
                          value={quizAnswers[q.id] || ""}
                          onChange={(e) =>
                            setQuizAnswers((a) => ({ ...a, [q.id]: e.target.value }))
                          }
                          placeholder="Type your response"
                        />
                      </Form.Group>
                    )}
                  </Card.Body>
                </Card>
              ))}

              {quizSubmitted && quizScore && (
                <Alert variant={quizScore.percentage >= settings.mcqThreshold ? "success" : "warning"}>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <div className="fw-semibold">Result</div>
                      <div>
                        Score: <strong>{quizScore.score}</strong> / {quizScore.total} &nbsp;(
                        {quizScore.percentage}%)
                      </div>
                      <div>Threshold: {settings.mcqThreshold}%</div>
                    </div>
                    <div style={{ minWidth: 220 }}>
                      <ProgressBar now={quizScore.percentage} label={`${quizScore.percentage}%`} />
                    </div>
                  </div>
                </Alert>
              )}
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={() => setActiveQuiz(null)}>
            Close
          </Button>
          <Button
            style={{ background: THEME.secondary, borderColor: THEME.secondary, color: THEME.dark }}
            onClick={submitQuiz}
          >
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}